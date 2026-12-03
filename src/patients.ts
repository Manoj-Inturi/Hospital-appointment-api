import prisma from "./lib/prisma";

// Create Patient
export async function createPatient(data: {
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
}) {
  return prisma.patient.create({
    data,
  });
}

// Get Patient by ID
export async function getPatient(id: number) {
  const patient = await prisma.patient.findUnique({
    where: { id },
  });

  if (patient === null) {
    throw new Error("Patient not found");
  }

  return patient;
}

// Search Patients by Name (case-insensitive)
export async function searchPatients(nameFragment: string) {
  return prisma.patient.findMany({
    where: {
      name: {
        contains: nameFragment,
        mode: "insensitive",
      },
    },
    orderBy: {
      name: "asc",
    },
  });
}

// Update Patient Phone
export async function updatePatientPhone(id: number, phone: string) {
  return prisma.patient.update({
    where: { id },
    data: { phone },
  });
}

// Delete Patient
export async function deletePatient(id: number) {
  return prisma.patient.delete({
    where: { id },
  });
}