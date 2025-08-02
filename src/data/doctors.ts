export interface Doctor {
  id: number
  name: string
  specialization: string
  profileImage: string
  availability: string[] // ISO date strings (YYYY-MM-DDTHH:mm)
}

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Anjali Sharma",
    specialization: "Cardiologist",
    profileImage: "https://randomuser.me/api/portraits/women/44.jpg",
    availability: ["2025-08-05T09:00", "2025-08-05T11:00", "2025-08-06T14:00"]
  },
  {
    id: 2,
    name: "Dr. Rajiv Singh",
    specialization: "Dermatologist",
    profileImage: "https://randomuser.me/api/portraits/men/36.jpg",
    availability: ["2025-08-05T10:00", "2025-08-07T09:00", "2025-08-08T13:00"]
  },
  {
    id: 3,
    name: "Dr. Priya Menon",
    specialization: "Pediatrician",
    profileImage: "https://randomuser.me/api/portraits/women/65.jpg",
    availability: ["2025-08-04T08:30", "2025-08-06T09:15", "2025-08-09T16:00"]
  },
  {
    id: 4,
    name: "Dr. Rohit Verma",
    specialization: "Orthopedic Surgeon",
    profileImage: "https://randomuser.me/api/portraits/men/27.jpg",
    availability: ["2025-08-05T14:00", "2025-08-07T15:30", "2025-08-10T11:00"]
  },
  {
    id: 5,
    name: "Dr. Kavya Rao",
    specialization: "Neurologist",
    profileImage: "https://randomuser.me/api/portraits/women/68.jpg",
    availability: ["2025-08-05T09:30", "2025-08-06T13:00", "2025-08-08T15:15"]
  },
  {
    id: 6,
    name: "Dr. Arjun Patel",
    specialization: "Gastroenterologist",
    profileImage: "https://randomuser.me/api/portraits/men/81.jpg",
    availability: ["2025-08-04T11:00", "2025-08-06T12:45", "2025-08-09T14:30"]
  },
  {
    id: 7,
    name: "Dr. Sneha Gupta",
    specialization: "Endocrinologist",
    profileImage: "https://randomuser.me/api/portraits/women/39.jpg",
    availability: ["2025-08-05T10:15", "2025-08-07T11:30", "2025-08-08T16:45"]
  },
  {
    id: 8,
    name: "Dr. Vikram Desai",
    specialization: "Pulmonologist",
    profileImage: "https://randomuser.me/api/portraits/men/52.jpg",
    availability: ["2025-08-05T09:45", "2025-08-06T14:30", "2025-08-10T13:00"]
  },
  {
    id: 9,
    name: "Dr. Maya Khanna",
    specialization: "Psychiatrist",
    profileImage: "https://randomuser.me/api/portraits/women/10.jpg",
    availability: ["2025-08-04T10:30", "2025-08-08T09:00", "2025-08-10T11:30"]
  },
  {
    id: 10,
    name: "Dr. Nikhil Kapoor",
    specialization: "Ophthalmologist",
    profileImage: "https://randomuser.me/api/portraits/men/22.jpg",
    availability: ["2025-08-06T09:00", "2025-08-07T13:15", "2025-08-09T15:00"]
  },
  {
    id: 11,
    name: "Dr. Isa Sharma",
    specialization: "Nephrologist",
    profileImage: "https://randomuser.me/api/portraits/women/12.jpg",
    availability: ["2025-08-05T11:00", "2025-08-07T10:45", "2025-08-10T14:30"]
  },
  {
    id: 12,
    name: "Dr. Devansh Chatterjee",
    specialization: "ENT Specialist",
    profileImage: "https://randomuser.me/api/portraits/men/4.jpg",
    availability: ["2025-08-06T08:00", "2025-08-08T09:30", "2025-08-09T12:00"]
  }
]
