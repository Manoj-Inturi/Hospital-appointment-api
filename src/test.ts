import prisma from "./lib/prisma";

import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients";

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments";

async function main() {

  console.log("\n── Patients ──────────────────────────");

  // Create Patient
  const patient = await createPatient({
    name: "Test Patient",
    email: "test.patient@example.com",
    phone: "9999999999",
  });

  console.log("Created:", patient.name, patient.id);

  // Get Patient
  const found = await getPatient(patient.id);
  console.log("Found:", found.name);

  // Update Patient
  const updated = await updatePatientPhone(
    patient.id,
    "8888888888"
  );

  console.log("Updated phone:", updated.phone);

  // Search Patients
  const results = await searchPatients("Test");
  console.log("Search results:", results.length);


  console.log("\n── Doctors ───────────────────────────");

  // Create Doctor
  const doctor = await createDoctor({
    name: "Dr. Test",
    specialty: "General Medicine",
    email: "dr.test@hospital.io",
  });

  console.log("Created:", doctor.name, doctor.id);

  // Get Doctor
  const foundDoctor = await getDoctor(doctor.id);
  console.log("Found:", foundDoctor.name);

  // List Doctors by Specialty
  const specialists = await listDoctorsBySpecialty("General");

  console.log(
    "General Medicine doctors:",
    specialists.length
  );


  console.log("\n── Appointments ──────────────────────");

  // Book Appointment
  const appt = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2027-09-01T09:00:00"),
    "Initial consultation"
  );

  console.log(
    "Booked:",
    appt.id,
    "for",
    appt.patient.name
  );

  // Get Complete Appointment
  const full = await getAppointmentFull(appt.id);

  console.log(
    "Full fetch:",
    full.patient.name,
    "with",
    full.doctor.name
  );

  // Get Doctor Schedule
  const schedule = await getDoctorUpcomingAppointments(
    doctor.id
  );

  console.log(
    "Doctor schedule:",
    schedule.length,
    "appointment(s)"
  );

  // Update Appointment Status
  const completed = await setAppointmentStatus(
    appt.id,
    "completed"
  );

  console.log(
    "Status updated to:",
    completed.status
  );

  // Book another appointment to test cancelAll
  const secondAppt = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2027-09-02T10:00:00"),
    "Follow-up consultation"
  );

  // Cancel all scheduled appointments
  const cancelled = await cancelAllPatientAppointments(
    patient.id
  );

  console.log(
    "Cancelled appointments:",
    cancelled
  );


  console.log("\n── Cleanup ───────────────────────────");

  // Delete Appointments
  await deleteAppointment(appt.id);
  await deleteAppointment(secondAppt.id);

  // Delete Patient
  await deletePatient(patient.id);

  // Delete Doctor
  await deleteDoctor(doctor.id);

  console.log("Test data cleaned up.");
}

main()
  .catch((error: unknown) => {
    console.error("Test failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });