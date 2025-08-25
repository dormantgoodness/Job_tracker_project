import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// 🟢 Create a new job application
app.post("/applications", async (req, res) => {
  console.log("Received application data:", req.body);
  try {
    const { company, position, status, deadline, notes } = req.body;

    const newApp = await prisma.jobApplication.create({
      data: {
        company,
        position,
        status,
        deadline: deadline ? new Date(deadline) : null, // ✅ make sure deadline is DateTime
        notes,
      },
    });

    res.json(newApp);
  } catch (error) {
    console.error("Error creating application:", error);
    res.status(500).json({ error: "Failed to add application" });
  }
});

// 🟢 Get all job applications
app.get("/applications", async (req, res) => {
  try {
    const applications = await prisma.jobApplication.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(applications);
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});

// 🟢 Update an application
app.put("/applications/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes, deadline } = req.body;

    const updatedApp = await prisma.jobApplication.update({
      where: { id: parseInt(id) },
      data: {
        status,
        notes,
        deadline: deadline ? new Date(deadline) : null,
      },
    });

    res.json(updatedApp);
  } catch (error) {
    console.error("Error updating application:", error);
    res.status(500).json({ error: "Failed to update application" });
  }
});

// 🟢 Delete an application
app.delete("/applications/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.jobApplication.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Application deleted" });
  } catch (error) {
    console.error("Error deleting application:", error);
    res.status(500).json({ error: "Failed to delete application" });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
