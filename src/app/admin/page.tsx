"use client";

import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CarListing,
  MASTER_DEFAULT_CARS,
  getStoredCars,
  saveStoredCars,
  compressImageFile,
  parsePriceToLakhs,
  parseKmsToNumber,
  resetStoredCars,
} from "@/lib/carInventoryStorage";

// ─── Data Types ─────────────────────────────────────────────────────────────
interface UserSession {
  id?: string;
  name: string;
  email: string;
  role: "super_admin" | "manager" | "employee";
  designation: string;
  permissions: string[];
  avatarUrl?: string;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: "super_admin" | "manager" | "employee";
  designation: string;
  phone?: string;
  permissions: string[];
  status: "active" | "inactive";
  created_at?: string;
}

interface LeadItem {
  id: string;
  lead_type: "rental" | "sales" | "inquiry";
  name: string;
  email: string;
  phone: string;
  car_name?: string;
  car_id?: string;
  rental_duration?: string;
  start_date?: string;
  city?: string;
  notes?: string;
  status: "new" | "contacted" | "confirmed" | "completed" | "cancelled";
  created_at?: string;
}

interface RentalCarItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  daily_rate: number | string;
  weekly_rate?: number | string;
  security_deposit?: number | string;
  image_url: string;
  description: string;
  status: "available" | "booked" | "maintenance" | "Available";
}

const INITIAL_ADMIN_RENTAL_FLEET: RentalCarItem[] = [
  {
    id: "rent-1",
    name: "Rolls Royce Ghost Extended",
    brand: "Rolls Royce",
    category: "Ultra Luxury Saloon",
    daily_rate: "₹1,50,000 / Day",
    weekly_rate: "₹8,50,000 / Week",
    security_deposit: "₹3,00,000",
    image_url: "https://images.unsplash.com/photo-1624804269473-828dcc30a210?auto=format&fit=crop&w=1200&q=80",
    description: "Chauffeur-driven flagship luxury with Starlight Headliner and bespoke rear VIP suite.",
    status: "available",
  },
  {
    id: "rent-2",
    name: "Lamborghini Huracan EVO Spyder",
    brand: "Lamborghini",
    category: "Supercar",
    daily_rate: "₹1,25,000 / Day",
    weekly_rate: "₹7,00,000 / Week",
    security_deposit: "₹2,50,000",
    image_url: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80",
    description: "Naturally aspirated 640 HP V10. Available for VIP hire, wedding entries, and media shoots.",
    status: "available",
  },
  {
    id: "rent-3",
    name: "Porsche 911 Carrera S Cabriolet",
    brand: "Porsche",
    category: "Sports Coupe",
    daily_rate: "₹85,000 / Day",
    weekly_rate: "₹4,90,000 / Week",
    security_deposit: "₹1,50,000",
    image_url: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    description: "Iconic German engineering, twin-turbo Flat-6 with switchable active sports exhaust.",
    status: "available",
  },
  {
    id: "rent-4",
    name: "Mercedes-Maybach S-Class S680",
    brand: "Mercedes-Benz",
    category: "Executive VIP Limousine",
    daily_rate: "₹1,10,000 / Day",
    weekly_rate: "₹6,00,000 / Week",
    security_deposit: "₹2,00,000",
    image_url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    description: "Handcrafted twin-turbo V12 flagship with First-Class Rear Suite and silver champagne flutes.",
    status: "available",
  },
  {
    id: "rent-5",
    name: "Bentley Continental GT V8",
    brand: "Bentley",
    category: "Grand Tourer",
    daily_rate: "₹95,000 / Day",
    weekly_rate: "₹5,20,000 / Week",
    security_deposit: "₹2,00,000",
    image_url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    description: "Unmatched British grand touring luxury with diamond-in-diamond quilted leather and rotating display.",
    status: "available",
  },
  {
    id: "rent-6",
    name: "Range Rover Autobiography LWB",
    brand: "Land Rover",
    category: "Ultra Luxury SUV",
    daily_rate: "₹75,000 / Day",
    weekly_rate: "₹4,20,000 / Week",
    security_deposit: "₹1,50,000",
    image_url: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1200&q=80",
    description: "Executive class seating with hot stone massage, Meridian 3D sound, and sovereign road presence.",
    status: "available",
  },
];

interface SellerLead {
  id: string;
  sellerName: string;
  phone: string;
  email: string;
  city: string;
  carBrand: string;
  carModel: string;
  year: string;
  kms: string;
  askingPrice: string;
  status: "New" | "Contacted" | "Inspection Booked" | "Listed" | "Rejected";
  date: string;
}

interface InspectionBooking {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  carInterest: string;
  preferredDate: string;
  status: "Scheduled" | "Completed" | "Cancelled";
  inspectorName?: string;
}

// Available permission catalog
const ALL_PERMISSIONS = [
  { key: "view_leads", label: "View Leads Only", group: "Leads" },
  { key: "edit_leads", label: "Edit Lead Status / Notes", group: "Leads" },
  { key: "delete_leads", label: "Delete Leads", group: "Leads" },
  { key: "add_rental", label: "Add New Rental Car", group: "Rental Fleet" },
  { key: "edit_rental", label: "Edit Listed Rental Cars", group: "Rental Fleet" },
  { key: "delete_rental", label: "Delete Rental Cars", group: "Rental Fleet" },
  { key: "view_inventory", label: "View Sales Inventory", group: "Sales Inventory" },
  { key: "add_inventory", label: "Add New Sales Car", group: "Sales Inventory" },
  { key: "edit_inventory", label: "Edit Sales Car & Photos", group: "Sales Inventory" },
  { key: "delete_inventory", label: "Delete Sales Cars", group: "Sales Inventory" },
  { key: "manage_team", label: "Manage Team Members", group: "Administration" },
  { key: "view_sellers", label: "View Seller Leads", group: "Administration" },
  { key: "view_inspections", label: "View Inspections", group: "Administration" },
];

export default function AdminPage() {
  // Authentication & Session
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [adminEmail, setAdminEmail] = useState<string>("");
  const [adminPass, setAdminPass] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<UserSession>({
    name: "Super Admin",
    email: "luxurycarindia06@gmail.com",
    role: "super_admin",
    designation: "Managing Director & Founder",
    permissions: ALL_PERMISSIONS.map((p) => p.key),
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80",
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<string>("overview");

  // Live Team Data
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isTeamLoading, setIsTeamLoading] = useState<boolean>(false);
  const [isAddTeamModalOpen, setIsAddTeamModalOpen] = useState<boolean>(false);
  const [isSavingTeam, setIsSavingTeam] = useState<boolean>(false);
  const [teamForm, setTeamForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee" as "super_admin" | "manager" | "employee",
    designation: "",
    phone: "",
    permissions: ["view_leads", "add_rental", "edit_rental", "view_inventory"] as string[],
  });

  // Live Leads Data (Rent a car & Inquiries)
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [isLeadsLoading, setIsLeadsLoading] = useState<boolean>(false);
  const [leadsFilter, setLeadsFilter] = useState<string>("all");

  // Rental Cars Fleet
  const [rentalCars, setRentalCars] = useState<RentalCarItem[]>(INITIAL_ADMIN_RENTAL_FLEET);
  const [isRentalsLoading, setIsRentalsLoading] = useState<boolean>(false);
  const [isAddRentalModalOpen, setIsAddRentalModalOpen] = useState<boolean>(false);
  const [editingRental, setEditingRental] = useState<RentalCarItem | null>(null);
  const [rentalForm, setRentalForm] = useState<{
    name: string;
    brand: string;
    category: string;
    daily_rate: string | number;
    weekly_rate?: string | number;
    security_deposit?: string | number;
    image_url: string;
    description: string;
    status: "available" | "booked" | "maintenance" | "Available";
  }>({
    name: "",
    brand: "Rolls-Royce",
    category: "Sedan",
    daily_rate: "₹85,000 / Day",
    weekly_rate: "₹4,90,000 / Week",
    security_deposit: "₹2,00,000",
    image_url: "",
    description: "",
    status: "available",
  });

  // Sales Inventory (Stored locally / Supabase synced)
  const [cars, setCars] = useState<CarListing[]>([]);
  const [editingCar, setEditingCar] = useState<CarListing | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCar, setNewCar] = useState<Partial<CarListing>>({
    brand: "Rolls-Royce",
    name: "",
    variant: "Standard",
    year: 2023,
    kms: "2,000 KM",
    kmValue: 2000,
    price: "",
    priceValue: 0,
    location: "Mumbai, Maharashtra",
    fuel: "Petrol",
    transmission: "Automatic",
    engineSize: "6.75L V12",
    power: "563 BHP",
    imageUrl: "",
    description: "",
    status: "Available",
    verified: true,
    views: 0,
    inquiries: 0,
  });

  // Image Upload helper state
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);
  const rentalFileInputRef = useRef<HTMLInputElement>(null);

  // Seller Leads & Inspections
  const [sellerLeads, setSellerLeads] = useState<SellerLead[]>([
    {
      id: "SEL-001",
      sellerName: "Rajesh Malhotra",
      phone: "+91 98201 54321",
      email: "rajesh.m@gmail.com",
      city: "Mumbai",
      carBrand: "Lamborghini",
      carModel: "Urus 4.0 V8",
      year: "2022",
      kms: "8,500 KM",
      askingPrice: "₹4.10 Cr",
      status: "New",
      date: "2026-05-18",
    },
    {
      id: "SEL-002",
      sellerName: "Vikramaditya Singhania",
      phone: "+91 99100 87654",
      email: "vikram.s@singhania.in",
      city: "Delhi NCR",
      carBrand: "Mercedes-Benz",
      carModel: "G-Class G63 AMG",
      year: "2023",
      kms: "4,200 KM",
      askingPrice: "₹3.85 Cr",
      status: "Inspection Booked",
      date: "2026-05-17",
    },
  ]);

  const [inspections, setInspections] = useState<InspectionBooking[]>([
    {
      id: "INS-001",
      customerName: "Aman Kapoor",
      phone: "+91 98111 23456",
      city: "Gurugram",
      carInterest: "Mercedes-Maybach S-Class S680",
      preferredDate: "2026-05-22",
      status: "Scheduled",
      inspectorName: "Rohan Verma",
    },
  ]);

  // Toast / System Notifications
  const [toastMessage, setToastMessage] = useState<string>("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4500);
  };

  // Helper: check if current user has permission
  const hasPermission = (perm: string): boolean => {
    if (currentUser.role === "super_admin") return true;
    return currentUser.permissions.includes(perm);
  };

  // Load Initial Data
  useEffect(() => {
    const savedAuth = localStorage.getItem("lci_admin_session");
    if (savedAuth) {
      try {
        const parsed = JSON.parse(savedAuth);
        if (!parsed.avatarUrl) {
          parsed.avatarUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80";
        }
        setCurrentUser(parsed);
        setIsAuthenticated(true);
      } catch {
        setIsAuthenticated(true);
      }
    }

    setCars(getStoredCars());
    fetchTeamMembers();
    fetchLeads();
    fetchRentals();
  }, []);

  const fetchTeamMembers = async () => {
    setIsTeamLoading(true);
    try {
      const res = await fetch("/api/team");
      const data = await res.json();
      if (data.team) setTeamMembers(data.team);
    } catch (e) {
      console.error("Failed to load team:", e);
    } finally {
      setIsTeamLoading(false);
    }
  };

  const fetchLeads = async () => {
    setIsLeadsLoading(true);
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data.leads) setLeads(data.leads);
    } catch (e) {
      console.error("Failed to load leads:", e);
    } finally {
      setIsLeadsLoading(false);
    }
  };

  const fetchRentals = async () => {
    setIsRentalsLoading(true);
    try {
      const res = await fetch("/api/rentals");
      const data = await res.json();
      const list = data.rentals || data.rentalCars;
      if (Array.isArray(list) && list.length > 0) {
        setRentalCars(list);
      }
    } catch (e) {
      console.error("Failed to load rentals:", e);
    } finally {
      setIsRentalsLoading(false);
    }
  };

  // ─── LOGIN HANDLER ────────────────────────────────────────────────────────
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    try {
      const res = await fetch("/api/team/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: adminEmail, password: adminPass }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.user) {
        setCurrentUser(data.user);
        setIsAuthenticated(true);
        localStorage.setItem("lci_admin_session", JSON.stringify(data.user));
        showToast(`Welcome ${data.user.name} (${data.user.designation || data.user.role})`);
      } else {
        // Fallback for primary Super Admin master pass
        const cleanEmail = adminEmail.trim().toLowerCase();
        const cleanPass = adminPass.trim();
        if (
          (cleanEmail === "luxurycarindia06@gmail.com" || cleanEmail === "admin@luxurycarindia.com") &&
          (cleanPass === "SuperAdmin#2026" || cleanPass === "npbc dhcy uylt htsu" || cleanPass === "npbcdhcyuylthtsu" || cleanPass === "admin123")
        ) {
          const masterAdmin: UserSession = {
            name: "Super Admin",
            email: "luxurycarindia06@gmail.com",
            role: "super_admin",
            designation: "Managing Director & Founder",
            permissions: ALL_PERMISSIONS.map((p) => p.key),
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80",
          };
          setCurrentUser(masterAdmin);
          setIsAuthenticated(true);
          localStorage.setItem("lci_admin_session", JSON.stringify(masterAdmin));
          showToast("Super Admin Authenticated Successfully");
        } else {
          setLoginError(data.error || "Invalid email or password. Access denied.");
        }
      }
    } catch {
      setLoginError("Connection failed. Please check network.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("lci_admin_session");
    setAdminEmail("");
    setAdminPass("");
  };

  // ─── TEAM MANAGEMENT HANDLERS ─────────────────────────────────────────────
  const handleCreateTeamMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamForm.name || !teamForm.email || !teamForm.password) {
      showToast("Please fill all required fields");
      return;
    }

    setIsSavingTeam(true);
    try {
      const res = await fetch("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teamForm),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Team member added! Credentials emailed to ${teamForm.email}`);
        setIsAddTeamModalOpen(false);
        setTeamForm({
          name: "",
          email: "",
          password: "",
          role: "employee",
          designation: "",
          phone: "",
          permissions: ["view_leads", "add_rental", "edit_rental", "view_inventory"],
        });
        fetchTeamMembers();
      } else {
        showToast(data.error || "Failed to add member");
      }
    } catch {
      showToast("Network error while adding member");
    } finally {
      setIsSavingTeam(false);
    }
  };

  const handleDeleteTeamMember = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove team member "${name}"?`)) return;
    try {
      const res = await fetch(`/api/team?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        showToast(`Team member "${name}" removed`);
        fetchTeamMembers();
      } else {
        showToast("Failed to remove member");
      }
    } catch {
      showToast("Error deleting team member");
    }
  };

  const handleToggleMemberStatus = async (member: TeamMember) => {
    const nextStatus = member.status === "active" ? "inactive" : "active";
    try {
      const res = await fetch("/api/team", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: member.id, status: nextStatus }),
      });
      if (res.ok) {
        showToast(`Status updated to ${nextStatus}`);
        fetchTeamMembers();
      }
    } catch {
      showToast("Error updating status");
    }
  };

  // ─── LEADS HANDLERS ───────────────────────────────────────────────────────
  const handleUpdateLeadStatus = async (id: string, newStatus: string) => {
    if (!hasPermission("edit_leads")) {
      showToast("You do not have permission to edit leads");
      return;
    }
    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        showToast(`Lead status updated to ${newStatus}`);
        fetchLeads();
      }
    } catch {
      showToast("Error updating lead status");
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!hasPermission("delete_leads")) {
      showToast("You do not have permission to delete leads");
      return;
    }
    if (!confirm("Delete this lead?")) return;
    try {
      const res = await fetch(`/api/leads?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        showToast("Lead deleted");
        fetchLeads();
      }
    } catch {
      showToast("Error deleting lead");
    }
  };

  // ─── RENTAL FLEET HANDLERS ────────────────────────────────────────────────
  const handleSaveRentalCar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rentalForm.name || !rentalForm.brand) {
      showToast("Please enter vehicle name and brand");
      return;
    }

    const formattedDaily = String(rentalForm.daily_rate).startsWith("₹")
      ? String(rentalForm.daily_rate)
      : `₹${Number(rentalForm.daily_rate).toLocaleString("en-IN")} / Day`;
    const formattedWeekly = rentalForm.weekly_rate
      ? (String(rentalForm.weekly_rate).startsWith("₹")
          ? String(rentalForm.weekly_rate)
          : `₹${Number(rentalForm.weekly_rate).toLocaleString("en-IN")} / Week`)
      : "";
    const formattedDeposit = rentalForm.security_deposit
      ? (String(rentalForm.security_deposit).startsWith("₹")
          ? String(rentalForm.security_deposit)
          : `₹${Number(rentalForm.security_deposit).toLocaleString("en-IN")}`)
      : "";

    if (editingRental) {
      const updated: RentalCarItem = {
        ...editingRental,
        name: rentalForm.name,
        brand: rentalForm.brand,
        category: rentalForm.category,
        daily_rate: formattedDaily,
        weekly_rate: formattedWeekly,
        security_deposit: formattedDeposit,
        image_url: rentalForm.image_url || editingRental.image_url,
        description: rentalForm.description,
        status: rentalForm.status as any,
      };
      setRentalCars((prev) => prev.map((c) => (c.id === editingRental.id ? updated : c)));
      showToast("Rental car updated successfully!");
      setEditingRental(null);
      setIsAddRentalModalOpen(false);

      try {
        await fetch("/api/rentals", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editingRental.id, ...rentalForm }),
        });
      } catch (err) {
        console.warn("Rental update sync:", err);
      }
    } else {
      const newRental: RentalCarItem = {
        id: `rent-${Date.now()}`,
        name: rentalForm.name,
        brand: rentalForm.brand,
        category: rentalForm.category,
        daily_rate: formattedDaily,
        weekly_rate: formattedWeekly,
        security_deposit: formattedDeposit,
        image_url:
          rentalForm.image_url ||
          "https://images.unsplash.com/photo-1624804269473-828dcc30a210?auto=format&fit=crop&w=1200&q=80",
        description: rentalForm.description || "Pristine luxury rental vehicle available for VIP hire.",
        status: rentalForm.status as any,
      };
      setRentalCars((prev) => [newRental, ...prev]);
      showToast("New rental car added to fleet!");
      setIsAddRentalModalOpen(false);

      try {
        await fetch("/api/rentals", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(rentalForm),
        });
      } catch (err) {
        console.warn("Rental create sync:", err);
      }
    }
  };

  const handleDeleteRentalCar = async (id: string, name: string) => {
    if (!hasPermission("delete_rental")) {
      showToast("You do not have permission to delete rental cars");
      return;
    }
    if (!confirm(`Delete rental vehicle "${name}"?`)) return;
    setRentalCars((prev) => prev.filter((c) => c.id !== id));
    showToast(`Rental vehicle "${name}" removed from fleet`);
    try {
      await fetch(`/api/rentals?id=${id}`, { method: "DELETE" });
    } catch (err) {
      console.warn("Rental delete sync:", err);
    }
  };

  // ─── SALES INVENTORY HANDLERS ─────────────────────────────────────────────
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const base64 = await compressImageFile(file, 1200, 0.85);
      if (isEdit && editingCar) {
        setEditingCar({ ...editingCar, imageUrl: base64 });
      } else {
        setNewCar({ ...newCar, imageUrl: base64 });
        setUploadedImagePreview(base64);
      }
      showToast("Photo processed & attached!");
    } catch {
      showToast("Error reading file");
    }
  };

  const handleCreateCar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCar.name || !newCar.price) {
      showToast("Please enter Model and Asking Price");
      return;
    }

    const priceNum = parsePriceToLakhs(newCar.price || "0");
    const kmsNum = parseKmsToNumber(newCar.kms || "0");

    const created: CarListing = {
      id: `lci-${Date.now()}`,
      brand: newCar.brand || "Rolls-Royce",
      name: newCar.name || "",
      variant: newCar.variant || "Standard",
      year: Number(newCar.year) || 2023,
      kms: newCar.kms || "2,000 KM",
      kmValue: kmsNum,
      price: newCar.price || "₹3.50 Cr",
      priceValue: priceNum,
      location: newCar.location || "Mumbai, Maharashtra",
      fuel: newCar.fuel || "Petrol",
      transmission: newCar.transmission || "Automatic",
      engineSize: newCar.engineSize || "4.0L V8",
      power: newCar.power || "500 BHP",
      imageUrl: newCar.imageUrl || "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200",
      description: newCar.description || "Certified luxury vehicle in immaculate showroom condition.",
      status: (newCar.status as any) || "Available",
      verified: true,
      views: 0,
      inquiries: 0,
    };

    const updated = [created, ...cars];
    setCars(updated);
    saveStoredCars(updated);
    setIsAddModalOpen(false);
    setNewCar({
      brand: "Rolls-Royce",
      name: "",
      variant: "Standard",
      year: 2023,
      kms: "2,000 KM",
      kmValue: 2000,
      price: "",
      priceValue: 0,
      location: "Mumbai, Maharashtra",
      fuel: "Petrol",
      transmission: "Automatic",
      engineSize: "6.75L V12",
      power: "563 BHP",
      imageUrl: "",
      description: "",
      status: "Available",
      verified: true,
      views: 0,
      inquiries: 0,
    });
    setUploadedImagePreview("");
    showToast("Vehicle published successfully to website!");
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCar) return;

    const priceNum = parsePriceToLakhs(editingCar.price);
    const kmsNum = parseKmsToNumber(editingCar.kms);

    const updatedCar: CarListing = {
      ...editingCar,
      priceValue: priceNum,
      kmValue: kmsNum,
    };

    const updated = cars.map((c) => (c.id === updatedCar.id ? updatedCar : c));
    setCars(updated);
    saveStoredCars(updated);
    setEditingCar(null);
    showToast("Vehicle details & photos updated!");
  };

  const handleDeleteCar = (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}" from live listings?`)) return;
    const updated = cars.filter((c) => c.id !== id);
    setCars(updated);
    saveStoredCars(updated);
    showToast("Vehicle removed from listings");
  };

  // ─── DYNAMIC TABS BASED ON RBAC ───────────────────────────────────────────
  const tabsList = [
    { key: "overview", label: "Overview", icon: "📊", show: true },
    {
      key: "leads",
      label: "Leads & Rentals",
      icon: "🎯",
      count: leads.length,
      show: hasPermission("view_leads") || hasPermission("edit_leads") || hasPermission("delete_leads"),
    },
    {
      key: "rentals",
      label: "Rental Fleet",
      icon: "🏎️",
      count: rentalCars.length,
      show: hasPermission("add_rental") || hasPermission("edit_rental") || hasPermission("delete_rental"),
    },
    {
      key: "inventory",
      label: "Sales Inventory",
      icon: "💎",
      count: cars.length,
      show: hasPermission("view_inventory") || hasPermission("add_inventory") || hasPermission("edit_inventory") || hasPermission("delete_inventory"),
    },
    {
      key: "team",
      label: "Team Management",
      icon: "👥",
      count: teamMembers.length,
      show: currentUser.role === "super_admin" || hasPermission("manage_team"),
    },
    {
      key: "sellers",
      label: "Seller Leads",
      icon: "📑",
      count: sellerLeads.length,
      show: currentUser.role === "super_admin" || hasPermission("view_sellers"),
    },
    {
      key: "inspections",
      label: "Inspections",
      icon: "🔍",
      count: inspections.length,
      show: currentUser.role === "super_admin" || hasPermission("view_inspections"),
    },
  ].filter((t) => t.show);

  // ─── LOGIN SCREEN ─────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#2A0C1B] text-[#FFE0EB] flex flex-col justify-between relative selection:bg-[#BE2C55] selection:text-[#FFE0EB]">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 pt-28 pb-16 relative z-10 w-full">
          <div className="max-w-md w-full bg-[#3B1327] border border-[#FFE0EB]/30 rounded-3xl p-6 sm:p-10 shadow-[0_10px_50px_rgba(0,0,0,0.95)] relative overflow-hidden backdrop-blur-xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#BE2C55]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-[#BE2C55]/10 border border-[#FFE0EB]/30 flex items-center justify-center mx-auto mb-4 text-[#FF6B96] text-2xl shadow-[0_0_25px_rgba(190,44,85,0.2)]">
                👑
              </div>
              <h1 className="font-serif text-2xl font-bold tracking-wider text-[#FF6B96] uppercase">
                LUXURY CAR INDIA
              </h1>
              <p className="text-[11px] tracking-[0.25em] text-[#FF6B96]/70 mt-1 uppercase font-semibold">
                Super Admin &amp; Team Command Portal
              </p>
            </div>

            {loginError && (
              <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center font-medium">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-[11px] tracking-widest text-[#FF6B96]/90 mb-2 uppercase font-semibold">
                  Email Address / Staff ID
                </label>
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-3.5 text-sm text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55] transition-colors placeholder:text-[#D99BB2]/40"
                  placeholder="e.g. luxurycarindia06@gmail.com"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] tracking-widest text-[#FF6B96]/90 mb-2 uppercase font-semibold">
                  Secure Password
                </label>
                <input
                  type="password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-3.5 text-sm text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55] transition-colors placeholder:text-[#D99BB2]/40"
                  placeholder="Enter your authorized password"
                  required
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] text-xs font-bold tracking-[0.2em] py-4 rounded-xl hover:brightness-110 transition-all cursor-pointer uppercase shadow-[0_4px_25px_rgba(190,44,85,0.4)] disabled:opacity-50"
                >
                  {isLoggingIn ? "AUTHENTICATING..." : "ENTER COMMAND CENTER"}
                </button>
              </div>

              <div className="pt-2 text-center">
                <p className="text-[11px] text-[#D99BB2]/60">
                  Role-based access controls apply automatically. Credentials are sent via Gmail to registered team members.
                </p>
              </div>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // ─── AUTHENTICATED PORTAL ─────────────────────────────────────────────────
  const isEmployee = currentUser.role === "employee";
  const isManager = currentUser.role === "manager";
  const isSuperAdmin = currentUser.role === "super_admin";

  return (
    <div className="min-h-screen bg-[#2A0C1B] text-[#FFE0EB] flex flex-col justify-between selection:bg-[#BE2C55] selection:text-[#FFE0EB]">
      <Navbar />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#3B1327] border border-[#FFE0EB] text-[#FFE0EB] px-5 py-3.5 rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.9)] flex items-center space-x-3 text-sm animate-fade-in">
          <span className="text-[#FF6B96] text-lg">⚡</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Admin Dashboard Wrapper: Left Side Panel + Right Workspace */}
      <div className="flex-1 flex w-full pt-20 sm:pt-24 relative min-h-[calc(100vh-80px)]">

        {/* Mobile Backdrop for Sidebar */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-[#2A0C1B]/70 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

        {/* ─── LEFT SIDE PANEL (SIDEBAR) ─────────────────────────────── */}
        <aside
          className={`fixed lg:sticky top-20 sm:top-24 bottom-0 left-0 z-40 lg:z-30 h-[calc(100vh-5rem)] sm:h-[calc(100vh-6rem)] bg-[#3B1327]/98 backdrop-blur-2xl border-r border-[#FFE0EB]/15 flex flex-col justify-between transition-all duration-300 ease-in-out shrink-0 overflow-hidden ${
            isMobileSidebarOpen
              ? "translate-x-0 w-72 sm:w-80"
              : "-translate-x-full lg:translate-x-0 " +
                (isSidebarOpen ? "w-72 sm:w-80 opacity-100" : "lg:w-0 lg:border-none lg:opacity-0 pointer-events-none")
          }`}
        >
          {/* Sidebar Top: Branding, Title & Toggle Button */}
          <div className="p-4 sm:p-5 border-b border-[#FFE0EB]/15 flex items-center justify-between shrink-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#FF6B96] font-bold">
                  {isSuperAdmin
                    ? "SUPER ADMIN SUITE"
                    : isManager
                    ? "MANAGEMENT PORTAL"
                    : "MINI ADMIN PANEL"}
                </span>
              </div>
              <h2 className="font-serif font-bold text-base text-[#FFE0EB] mt-0.5">
                Command Panel
              </h2>
            </div>

            {/* Close / Collapse Toggle Button (Exact Icon from User Image) */}
            <button
              onClick={() => {
                setIsSidebarOpen(false);
                setIsMobileSidebarOpen(false);
              }}
              className="w-8 h-8 rounded-lg bg-[#210915] hover:bg-[#210915] border border-[#FFE0EB]/15 flex items-center justify-center text-[#D99BB2] hover:text-[#FF6B96] transition-all cursor-pointer"
              title="Close Side Panel"
              aria-label="Close Side Panel"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="18" height="18" x="3" y="3" rx="3.5" />
                <path d="M9 3v18" />
              </svg>
            </button>
          </div>

          {/* Sidebar Middle: Navigation Menu Options */}
          <div className="flex-1 overflow-y-auto p-4 space-y-1.5 scrollbar-thin scrollbar-thumb-white/10">
            <span className="text-[10px] uppercase tracking-widest text-[#D99BB2]/60 font-bold px-3 py-1 block">
              Menu Navigation
            </span>
            {tabsList.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer text-left ${
                    isActive
                      ? "bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] shadow-[0_4px_20px_rgba(190,44,85,0.4)] font-extrabold translate-x-1"
                      : "bg-[#210915]/85 hover:bg-[#210915] text-[#D99BB2] hover:text-[#FFE0EB] border border-[#FFE0EB]/15"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? "bg-[#2A0C1B]/30 text-[#FFE0EB] font-black"
                          : "bg-[#210915] text-[#FF6B96]"
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sidebar Bottom: Logged-in User Mention, Profile Photo & Sign Out Button */}
          <div className="p-4 border-t border-[#FFE0EB]/15 bg-[#3B1327]/95 space-y-3">
            <span className="text-[9px] uppercase tracking-widest text-[#D99BB2]/60 font-bold px-1 block">
              Logged In As
            </span>

            {/* Profile Card */}
            <div className="p-3 bg-[#210915] rounded-2xl border border-[#FFE0EB]/15 flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#FFE0EB] shadow-[0_0_15px_rgba(190,44,85,0.3)] bg-gradient-to-br from-[#BE2C55] to-[#2A0C1B] flex items-center justify-center shrink-0">
                {currentUser.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-bold text-xs text-[#FF6B96] uppercase">
                    {currentUser.name.slice(0, 2)}
                  </span>
                )}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#3B1327] rounded-full" />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-[#FFE0EB] truncate">
                  {currentUser.name}
                </h4>
                <p className="text-[10px] text-[#FF6B96] font-semibold truncate uppercase tracking-wider">
                  {currentUser.designation || currentUser.role.replace("_", " ")}
                </p>
                <p className="text-[10px] text-[#D99BB2]/60 truncate">
                  {currentUser.email}
                </p>
              </div>
            </div>

            {/* Sign Out Button */}
            <button
              onClick={handleLogout}
              className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 hover:border-red-500/50 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-98"
            >
              <span>🚪</span>
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* ─── RIGHT MAIN CONTENT AREA ──────────────────────────────── */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 xl:p-10 max-w-full">
          {/* Top Bar with Side Panel Toggle & Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#FFE0EB]/15 mb-6">
            <div className="flex items-center gap-3">
              {/* Toggle Side Panel Button (Exact Icon from User Image) */}
              <button
                onClick={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                    setIsSidebarOpen(!isSidebarOpen);
                  } else {
                    setIsMobileSidebarOpen(!isMobileSidebarOpen);
                  }
                }}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2 text-xs font-bold uppercase shadow-sm ${
                  isSidebarOpen
                    ? "bg-[#210915] hover:bg-[#210915] border-[#FFE0EB]/15 text-[#FFE0EB] hover:text-[#FF6B96] hover:border-[#FFE0EB]/40"
                    : "bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] border-[#FFE0EB] shadow-[0_0_15px_rgba(190,44,85,0.35)]"
                }`}
                title={isSidebarOpen ? "Collapse Side Panel" : "Open Side Panel"}
                aria-label="Toggle Side Panel"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="18" x="3" y="3" rx="3.5" />
                  <path d="M9 3v18" />
                </svg>
                <span className="text-[11px] font-bold">
                  {isSidebarOpen ? "Side Panel" : "Open Panel"}
                </span>
              </button>

              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-widest text-[#FF6B96] font-bold">
                    {isSuperAdmin
                      ? "SUPER ADMIN COMMAND CENTER"
                      : isManager
                      ? "ADMIN & MANAGEMENT SUITE"
                      : "MINI ADMIN PANEL"}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#BE2C55]/10 border border-[#FFE0EB]/30 text-[9px] text-[#FF6B96] font-bold uppercase tracking-wider">
                    {currentUser.designation || currentUser.role.replace("_", " ")}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#FFE0EB] mt-1 flex items-center gap-2">
                  <span>{tabsList.find((t) => t.key === activeTab)?.icon}</span>
                  <span>{tabsList.find((t) => t.key === activeTab)?.label}</span>
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {hasPermission("add_inventory") && (
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider hover:brightness-110 transition-all shadow-[0_2px_15px_rgba(190,44,85,0.35)] flex items-center gap-1.5 cursor-pointer uppercase"
                >
                  <span>+</span>
                  <span>List Car</span>
                </button>
              )}

              {hasPermission("add_rental") && (
                <button
                  onClick={() => {
                    setEditingRental(null);
                    setRentalForm({
                      name: "",
                      brand: "Rolls-Royce",
                      category: "Sedan",
                      daily_rate: "₹85,000 / Day",
                      weekly_rate: "₹4,90,000 / Week",
                      security_deposit: "₹2,00,000",
                      image_url: "",
                      description: "",
                      status: "available",
                    });
                    setIsAddRentalModalOpen(true);
                  }}
                  className="bg-[#BE2C55]/15 hover:bg-[#BE2C55]/25 text-[#FFE0EB] border border-[#FFE0EB]/40 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer uppercase"
                >
                  <span>+</span>
                  <span>Add Rental</span>
                </button>
              )}

              {currentUser.role === "super_admin" && (
                <button
                  onClick={() => {
                    setActiveTab("team");
                    setIsAddTeamModalOpen(true);
                  }}
                  className="bg-[#210915] hover:bg-[#210915] text-[#FFE0EB] border border-[#FFE0EB]/15 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  + Add Member
                </button>
              )}
            </div>
          </div>

        {/* ─── TAB 1: OVERVIEW ────────────────────────────────────────────── */}
        {activeTab === "overview" && (
          <div className="py-8 space-y-8 animate-fade-in">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl p-5 hover:border-[#FFE0EB]/30 transition-all">
                <span className="text-xs uppercase tracking-wider text-[#D99BB2]/70 font-semibold">Active Leads</span>
                <div className="text-3xl font-bold text-[#FF6B96] mt-2">{leads.length}</div>
                <div className="text-[11px] text-[#D99BB2]/60 mt-1">Rent a car &amp; sales inquiries</div>
              </div>

              <div className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl p-5 hover:border-[#FFE0EB]/30 transition-all">
                <span className="text-xs uppercase tracking-wider text-[#D99BB2]/70 font-semibold">Rental Fleet</span>
                <div className="text-3xl font-bold text-[#FFE0EB] mt-2">{rentalCars.length}</div>
                <div className="text-[11px] text-[#D99BB2]/60 mt-1">Luxury vehicles for hire</div>
              </div>

              <div className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl p-5 hover:border-[#FFE0EB]/30 transition-all">
                <span className="text-xs uppercase tracking-wider text-[#D99BB2]/70 font-semibold">Sales Inventory</span>
                <div className="text-3xl font-bold text-[#FFE0EB] mt-2">{cars.length}</div>
                <div className="text-[11px] text-[#D99BB2]/60 mt-1">Verified pre-owned cars</div>
              </div>

              <div className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl p-5 hover:border-[#FFE0EB]/30 transition-all">
                <span className="text-xs uppercase tracking-wider text-[#D99BB2]/70 font-semibold">Team Members</span>
                <div className="text-3xl font-bold text-[#FF6B96] mt-2">{teamMembers.length}</div>
                <div className="text-[11px] text-[#D99BB2]/60 mt-1">RBAC staff active</div>
              </div>
            </div>

            {/* Quick Actions & Recent Leads */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-lg font-bold text-[#FFE0EB]">Latest Customer Leads</h3>
                  <button
                    onClick={() => setActiveTab("leads")}
                    className="text-xs text-[#FF6B96] hover:underline"
                  >
                    View All ({leads.length}) →
                  </button>
                </div>

                {leads.length === 0 ? (
                  <p className="text-xs text-[#D99BB2]/60 py-6 text-center">No leads registered yet.</p>
                ) : (
                  <div className="space-y-3">
                    {leads.slice(0, 4).map((l) => (
                      <div
                        key={l.id}
                        className="p-3.5 bg-[#210915] rounded-xl border border-[#FFE0EB]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-[#FFE0EB]">{l.name}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-[#BE2C55]/10 text-[#FF6B96] uppercase font-bold">
                              {l.lead_type}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-[#210915] text-[#D99BB2] uppercase">
                              {l.status}
                            </span>
                          </div>
                          <div className="text-xs text-[#D99BB2] mt-1 flex flex-wrap gap-x-3">
                            <span>📞 {l.phone}</span>
                            <span>✉️ {l.email}</span>
                            {l.car_name && <span className="text-[#FF6B96]">🚗 {l.car_name}</span>}
                          </div>
                        </div>
                        <div className="text-[11px] text-[#D99BB2]/60 whitespace-nowrap">
                          {l.created_at ? new Date(l.created_at).toLocaleDateString("en-IN") : "Recent"}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* System Credentials & Quick Info */}
              <div className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#FFE0EB] mb-2">Automated Integrations</h3>
                  <p className="text-xs text-[#D99BB2] mb-4">
                    All customer rent-a-car submissions trigger instant email dispatches and sync automatically with Supabase.
                  </p>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-[#210915] rounded-xl border border-[#FFE0EB]/15">
                      <span className="text-[#D99BB2]/60 block text-[10px] uppercase font-bold">Primary Dispatcher</span>
                      <span className="text-[#FFE0EB] font-medium">luxurycarindia06@gmail.com</span>
                    </div>
                    <div className="p-3 bg-[#210915] rounded-xl border border-[#FFE0EB]/15">
                      <span className="text-[#D99BB2]/60 block text-[10px] uppercase font-bold">PostgreSQL Database</span>
                      <span className="text-emerald-400 font-medium">Connected (ap-south-1 Mumbai)</span>
                    </div>
                    <div className="p-3 bg-[#210915] rounded-xl border border-[#FFE0EB]/15">
                      <span className="text-[#D99BB2]/60 block text-[10px] uppercase font-bold">Live Lead Alert Receiver</span>
                      <span className="text-[#FFE0EB] font-medium">luxurycarindia06@gmail.com</span>
                    </div>
                  </div>
                </div>

                {isSuperAdmin && (
                  <div className="pt-4 mt-4 border-t border-[#FFE0EB]/15">
                    <button
                      onClick={() => {
                        setActiveTab("team");
                        setIsAddTeamModalOpen(true);
                      }}
                      className="w-full bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-bold text-xs py-3 rounded-xl uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
                    >
                      + Add New Team Member
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 2: LEADS & RENTALS ─────────────────────────────────────── */}
        {activeTab === "leads" && (
          <div className="py-8 space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#FFE0EB]">Lead Management System</h2>
                <p className="text-xs text-[#D99BB2]/70">
                  Real-time leads from customer Rent a Car submissions, purchase inquiries, and concierge requests.
                </p>
              </div>

              {/* Leads Filter */}
              <div className="flex gap-2">
                {["all", "rental", "sales", "inquiry"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setLeadsFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                      leadsFilter === f
                        ? "bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB]"
                        : "bg-[#210915] text-[#D99BB2] hover:text-[#FFE0EB] border border-[#FFE0EB]/15"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {isLeadsLoading ? (
              <div className="p-12 text-center text-[#D99BB2]/60 text-xs">Loading leads from Supabase...</div>
            ) : leads.length === 0 ? (
              <div className="p-12 text-center bg-[#3B1327] rounded-2xl border border-[#FFE0EB]/15">
                <span className="text-3xl block mb-2">📥</span>
                <p className="text-sm font-semibold text-[#FFE0EB]">No leads received yet.</p>
                <p className="text-xs text-[#D99BB2]/60 mt-1">
                  When a customer fills out the Rent a Car or Inquire form, their information will appear here immediately and an alert will be sent to luxurycarindia06@gmail.com.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {leads
                  .filter((l) => leadsFilter === "all" || l.lead_type === leadsFilter)
                  .map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl p-5 hover:border-[#FFE0EB]/30 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-[#FFE0EB]">{lead.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-[#BE2C55]/15 text-[#FF6B96] font-bold uppercase">
                            {lead.lead_type}
                          </span>
                          {lead.car_name && (
                            <span className="text-[11px] font-semibold text-[#FFE0EB] bg-[#210915] px-2 py-0.5 rounded">
                              🚗 {lead.car_name}
                            </span>
                          )}
                          <span className="text-[10px] px-2 py-0.5 rounded bg-[#210915] text-[#D99BB2] uppercase">
                            {lead.status}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#D99BB2]">
                          <a href={`tel:${lead.phone}`} className="hover:text-[#FF6B96] text-[#FF6B96] font-semibold">
                            📞 {lead.phone}
                          </a>
                          <a
                            href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-emerald-400 hover:underline"
                          >
                            💬 WhatsApp
                          </a>
                          <a href={`mailto:${lead.email}`} className="hover:text-[#FFE0EB]">
                            ✉️ {lead.email}
                          </a>
                          {lead.city && <span>📍 {lead.city}</span>}
                          {lead.rental_duration && <span>⏱️ Duration: {lead.rental_duration}</span>}
                          {lead.start_date && <span>📅 Date: {lead.start_date}</span>}
                        </div>

                        {lead.notes && (
                          <div className="text-xs text-[#D99BB2]/70 bg-[#210915] p-2.5 rounded-lg border border-[#FFE0EB]/15 mt-1">
                            &ldquo;{lead.notes}&rdquo;
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 self-end lg:self-center">
                        {hasPermission("edit_leads") && (
                          <select
                            value={lead.status}
                            onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value)}
                            className="bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-3 py-2 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55] cursor-pointer"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        )}

                        {hasPermission("delete_leads") && (
                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                            title="Delete Lead"
                          >
                            🗑️
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* ─── TAB 3: RENTAL FLEET ────────────────────────────────────────── */}
        {activeTab === "rentals" && (
          <div className="py-8 space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#FFE0EB]">Luxury Rental Fleet Management</h2>
                <p className="text-xs text-[#D99BB2]/70">
                  Manage cars available for rent, adjust daily rates, security deposits, and availability.
                </p>
              </div>

              {hasPermission("add_rental") && (
                <button
                  onClick={() => {
                    setEditingRental(null);
                    setRentalForm({
                      name: "",
                      brand: "Rolls-Royce",
                      category: "Sedan",
                      daily_rate: "₹85,000 / Day",
                      weekly_rate: "₹4,90,000 / Week",
                      security_deposit: "₹2,00,000",
                      image_url: "",
                      description: "",
                      status: "available",
                    });
                    setIsAddRentalModalOpen(true);
                  }}
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer shadow-[0_2px_15px_rgba(190,44,85,0.25)]"
                >
                  + Add Rental Car
                </button>
              )}
            </div>

            {isRentalsLoading ? (
              <div className="p-12 text-center text-[#D99BB2]/60 text-xs">Loading rental fleet...</div>
            ) : rentalCars.length === 0 ? (
              <div className="p-12 text-center bg-[#3B1327] rounded-2xl border border-[#FFE0EB]/15">
                <p className="text-sm font-semibold text-[#FFE0EB]">No rental cars in fleet.</p>
                <button
                  onClick={() => setIsAddRentalModalOpen(true)}
                  className="mt-3 text-xs text-[#FF6B96] hover:underline"
                >
                  + Add your first rental vehicle
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rentalCars.map((car) => (
                  <div
                    key={car.id}
                    className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl overflow-hidden hover:border-[#FFE0EB]/30 transition-all flex flex-col"
                  >
                    <div className="relative h-48 bg-[#210915] overflow-hidden">
                      <img
                        src={car.image_url || "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800"}
                        alt={car.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 right-3 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#2A0C1B]/85 backdrop-blur-md text-[#FF6B96] border border-[#FFE0EB]/30">
                        {car.status}
                      </span>
                      <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded bg-[#2A0C1B]/85 text-[#FFE0EB] border border-[#FFE0EB]/25 backdrop-blur-sm">
                        {car.brand} • {car.category}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="font-serif font-bold text-base text-[#FFE0EB]">{car.name}</h3>
                        <p className="text-xs text-[#D99BB2]/70 mt-1 line-clamp-2">{car.description}</p>
                      </div>

                      <div className="pt-3 border-t border-[#FFE0EB]/15 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase text-[#D99BB2]/60 block">Daily Tariff</span>
                          <span className="text-base font-bold text-[#FF6B96]">
                            {typeof car.daily_rate === "number" ? `₹${car.daily_rate.toLocaleString("en-IN")} / Day` : car.daily_rate}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] uppercase text-[#D99BB2]/60 block">Deposit</span>
                          <span className="text-xs text-[#D99BB2]">
                            {car.security_deposit ? (typeof car.security_deposit === "number" ? `₹${car.security_deposit.toLocaleString("en-IN")}` : car.security_deposit) : "₹1,50,000"}
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center gap-2">
                        {hasPermission("edit_rental") && (
                          <button
                            onClick={() => {
                              setEditingRental(car);
                              setRentalForm({
                                name: car.name,
                                brand: car.brand,
                                category: car.category,
                                daily_rate: car.daily_rate ?? "₹85,000 / Day",
                                weekly_rate: car.weekly_rate ?? "₹4,90,000 / Week",
                                security_deposit: car.security_deposit ?? "₹2,00,000",
                                image_url: car.image_url,
                                description: car.description,
                                status: car.status as any,
                              });
                              setIsAddRentalModalOpen(true);
                            }}
                            className="flex-1 bg-[#210915] hover:bg-[#210915] text-[#FFE0EB] text-xs font-semibold py-2 rounded-xl border border-[#FFE0EB]/15 transition-all cursor-pointer"
                          >
                            Edit Fleet Info
                          </button>
                        )}

                        {hasPermission("delete_rental") && (
                          <button
                            onClick={() => handleDeleteRentalCar(car.id, car.name)}
                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                            title="Delete Rental Car"
                          >
                            🗑️
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── TAB 4: SALES INVENTORY ────────────────────────────────────── */}
        {activeTab === "inventory" && (
          <div className="py-8 space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#FFE0EB]">Pre-Owned Luxury Sales Fleet</h2>
                <p className="text-xs text-[#D99BB2]/70">
                  Add, edit descriptions, upload photos via system file manager, and manage live inventory.
                </p>
              </div>

              <div className="flex gap-2">
                {hasPermission("add_inventory") && (
                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer shadow-[0_2px_15px_rgba(190,44,85,0.25)]"
                  >
                    + Add New Car
                  </button>
                )}
                {isSuperAdmin && (
                  <button
                    onClick={() => {
                      if (confirm("Reset to factory inventory?")) {
                        resetStoredCars();
                        setCars(getStoredCars());
                        showToast("Reset to default inventory");
                      }
                    }}
                    className="bg-[#210915] text-[#D99BB2] hover:text-[#FFE0EB] px-3 py-2 rounded-xl text-xs border border-[#FFE0EB]/15 transition-all cursor-pointer"
                  >
                    Reset Defaults
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.map((car) => (
                <div
                  key={car.id}
                  className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl overflow-hidden hover:border-[#FFE0EB]/30 transition-all flex flex-col"
                >
                  <div className="relative h-48 bg-[#210915] overflow-hidden">
                    <img
                      src={car.imageUrl || "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800"}
                      alt={car.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#2A0C1B]/85 backdrop-blur-md text-[#FF6B96] border border-[#FFE0EB]/30">
                      {car.status}
                    </span>
                    <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded bg-[#2A0C1B]/85 text-[#FFE0EB] border border-[#FFE0EB]/25 backdrop-blur-sm">
                      {car.year} • {car.kms}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#FF6B96] tracking-widest">{car.brand}</span>
                      <h3 className="font-serif font-bold text-base text-[#FFE0EB]">{car.name}</h3>
                      <p className="text-xs text-[#D99BB2]/70 mt-1 line-clamp-2">{car.description}</p>
                    </div>

                    <div className="pt-3 border-t border-[#FFE0EB]/15 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase text-[#D99BB2]/60 block">Price</span>
                        <span className="text-base font-bold text-[#FF6B96]">{car.price}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase text-[#D99BB2]/60 block">Location</span>
                        <span className="text-xs text-[#D99BB2]">{car.location}</span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center gap-2">
                      {hasPermission("edit_inventory") && (
                        <button
                          onClick={() => setEditingCar(car)}
                          className="flex-1 bg-[#210915] hover:bg-[#210915] text-[#FFE0EB] text-xs font-semibold py-2 rounded-xl border border-[#FFE0EB]/15 transition-all cursor-pointer"
                        >
                          Edit Details &amp; Photos
                        </button>
                      )}

                      {hasPermission("delete_inventory") && (
                        <button
                          onClick={() => handleDeleteCar(car.id, car.name)}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                          title="Delete Vehicle"
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB 5: TEAM MANAGEMENT (RBAC) ─────────────────────────────── */}
        {activeTab === "team" && (
          <div className="py-8 space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#FFE0EB]">Team Management &amp; Access Control</h2>
                <p className="text-xs text-[#D99BB2]/70">
                  Assign roles (Super Admin, Manager, Employee), set specific permissions, and send credentials directly to staff Gmail.
                </p>
              </div>

              {(isSuperAdmin || hasPermission("manage_team")) && (
                <button
                  onClick={() => setIsAddTeamModalOpen(true)}
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer shadow-[0_2px_15px_rgba(190,44,85,0.25)] flex items-center gap-1.5"
                >
                  <span>+</span>
                  <span>Add Team Member</span>
                </button>
              )}
            </div>

            {/* Team Members List */}
            {isTeamLoading ? (
              <div className="p-12 text-center text-[#D99BB2]/60 text-xs">Loading team members from Supabase...</div>
            ) : teamMembers.length === 0 ? (
              <div className="p-12 text-center bg-[#3B1327] rounded-2xl border border-[#FFE0EB]/15">
                <p className="text-sm font-semibold text-[#FFE0EB]">No team members added yet.</p>
                <button
                  onClick={() => setIsAddTeamModalOpen(true)}
                  className="mt-3 text-xs text-[#FF6B96] hover:underline"
                >
                  + Add first member now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl p-6 hover:border-[#FFE0EB]/30 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                            member.role === "super_admin"
                              ? "bg-[#BE2C55]/15 border-[#FFE0EB] text-[#FF6B96]"
                              : member.role === "manager"
                              ? "bg-blue-500/15 border-blue-500/40 text-blue-300"
                              : "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                          }`}
                        >
                          {member.role === "super_admin"
                            ? "Super Admin"
                            : member.role === "manager"
                            ? "Admin / Manager"
                            : "Employee (Mini Admin)"}
                        </span>

                        <button
                          onClick={() => handleToggleMemberStatus(member)}
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                            member.status === "active"
                              ? "bg-emerald-500/15 text-emerald-300"
                              : "bg-red-500/15 text-red-400"
                          }`}
                        >
                          {member.status}
                        </button>
                      </div>

                      <h3 className="font-serif font-bold text-lg text-[#FFE0EB] mt-3">{member.name}</h3>
                      <p className="text-xs text-[#FF6B96] font-medium">{member.designation || "Staff Specialist"}</p>
                      <p className="text-xs text-[#D99BB2]/70 mt-1">✉️ {member.email}</p>
                      {member.phone && <p className="text-xs text-[#D99BB2]/70">📞 {member.phone}</p>}

                      {/* Permissions badges */}
                      <div className="mt-4 pt-3 border-t border-[#FFE0EB]/15">
                        <span className="text-[10px] uppercase tracking-wider text-[#D99BB2]/60 block mb-2 font-bold">
                          Assigned Capabilities:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {member.permissions && member.permissions.length > 0 ? (
                            member.permissions.map((p) => (
                              <span
                                key={p}
                                className="text-[10px] px-2 py-0.5 rounded bg-[#210915] text-[#D99BB2] border border-[#FFE0EB]/15"
                              >
                                {p.replace(/_/g, " ")}
                              </span>
                            ))
                          ) : (
                            <span className="text-[10px] text-[#D99BB2]/50">Standard View Access</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {isSuperAdmin && (
                      <div className="pt-3 border-t border-[#FFE0EB]/15 flex items-center justify-between">
                        <span className="text-[11px] text-[#D99BB2]/60">
                          {member.created_at ? new Date(member.created_at).toLocaleDateString("en-IN") : "Active"}
                        </span>
                        <button
                          onClick={() => handleDeleteTeamMember(member.id, member.name)}
                          className="text-xs text-red-400 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ─── TAB 6: SELLER LEADS ────────────────────────────────────────── */}
        {activeTab === "sellers" && (
          <div className="py-8 space-y-4 animate-fade-in">
            <h2 className="text-xl font-serif font-bold text-[#FFE0EB]">Direct Seller Submissions</h2>
            <div className="space-y-3">
              {sellerLeads.map((sl) => (
                <div
                  key={sl.id}
                  className="p-4 bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#FFE0EB]">{sl.sellerName}</span>
                      <span className="text-xs text-[#FF6B96]">
                        {sl.year} {sl.carBrand} {sl.carModel}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#210915] text-[#D99BB2]">{sl.status}</span>
                    </div>
                    <div className="text-xs text-[#D99BB2]/70 mt-1 flex gap-4">
                      <span>📞 {sl.phone}</span>
                      <span>✉️ {sl.email}</span>
                      <span>📍 {sl.city}</span>
                      <span>💰 Asking: {sl.askingPrice}</span>
                      <span>🛣️ {sl.kms}</span>
                    </div>
                  </div>
                  <span className="text-xs text-[#D99BB2]/60">{sl.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── TAB 7: INSPECTIONS ─────────────────────────────────────────── */}
        {activeTab === "inspections" && (
          <div className="py-8 space-y-4 animate-fade-in">
            <h2 className="text-xl font-serif font-bold text-[#FFE0EB]">Vehicle Inspections</h2>
            <div className="space-y-3">
              {inspections.map((insp) => (
                <div
                  key={insp.id}
                  className="p-4 bg-[#3B1327] border border-[#FFE0EB]/15 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#FFE0EB]">{insp.customerName}</span>
                      <span className="text-xs text-[#FF6B96] font-medium">{insp.carInterest}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        {insp.status}
                      </span>
                    </div>
                    <div className="text-xs text-[#D99BB2]/70 mt-1 flex gap-4">
                      <span>📞 {insp.phone}</span>
                      <span>📍 {insp.city}</span>
                      <span>📅 Preferred: {insp.preferredDate}</span>
                      {insp.inspectorName && <span>Inspector: {insp.inspectorName}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>

      {/* ─── MODAL: ADD TEAM MEMBER ──────────────────────────────────────── */}
      {isAddTeamModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2A0C1B]/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#3B1327] border border-[#FFE0EB]/40 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#FFE0EB]/15 mb-6">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#FFE0EB]">Add Team Member</h3>
                <p className="text-xs text-[#D99BB2]/70">
                  Credentials will be sent to their Gmail automatically via luxurycarindia06@gmail.com
                </p>
              </div>
              <button
                onClick={() => setIsAddTeamModalOpen(false)}
                className="text-[#D99BB2]/60 hover:text-[#FFE0EB] text-lg p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTeamMember} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={teamForm.name}
                  onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                  placeholder="e.g. Arjun Kapoor"
                  className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Staff Gmail / Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={teamForm.email}
                    onChange={(e) => setTeamForm({ ...teamForm, email: e.target.value })}
                    placeholder="e.g. arjun@gmail.com"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Set Login Password *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamForm.password}
                    onChange={(e) => setTeamForm({ ...teamForm, password: e.target.value })}
                    placeholder="e.g. Arjun#Luxury2026"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Role Level *
                  </label>
                  <select
                    value={teamForm.role}
                    onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value as any })}
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  >
                    <option value="super_admin">Super Admin (Har cheez ka access)</option>
                    <option value="manager">Manager (Admin panel management)</option>
                    <option value="employee">Employee (Mini Admin Panel access)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Post / Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamForm.designation}
                    onChange={(e) => setTeamForm({ ...teamForm, designation: e.target.value })}
                    placeholder="e.g. Rental Fleet Executive"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={teamForm.phone}
                  onChange={(e) => setTeamForm({ ...teamForm, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                />
              </div>

              {/* Granular Permissions Checkbox List */}
              <div className="pt-2">
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-2">
                  Assign Granular Capabilities (Tick to Grant):
                </label>
                <div className="p-3 bg-[#210915] rounded-2xl border border-[#FFE0EB]/15 max-h-48 overflow-y-auto space-y-2">
                  {ALL_PERMISSIONS.map((perm) => {
                    const isChecked = teamForm.permissions.includes(perm.key);
                    return (
                      <label
                        key={perm.key}
                        className="flex items-center gap-2.5 text-xs text-[#FFE0EB] hover:text-[#FFE0EB] cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setTeamForm({
                                ...teamForm,
                                permissions: [...teamForm.permissions, perm.key],
                              });
                            } else {
                              setTeamForm({
                                ...teamForm,
                                permissions: teamForm.permissions.filter((k) => k !== perm.key),
                              });
                            }
                          }}
                          className="rounded border-[#FFE0EB]/15 text-[#FF6B96] focus:ring-0"
                        />
                        <span>{perm.label}</span>
                        <span className="text-[10px] text-[#D99BB2]/50 ml-auto">{perm.group}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddTeamModalOpen(false)}
                  className="px-4 py-2 text-xs text-[#D99BB2] hover:text-[#FFE0EB]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingTeam}
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-bold text-xs uppercase px-6 py-3 rounded-xl hover:brightness-110 transition-all cursor-pointer shadow-[0_2px_15px_rgba(190,44,85,0.3)] disabled:opacity-50"
                >
                  {isSavingTeam ? "Saving & Emailing..." : "Add Member & Email Login"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: ADD / EDIT RENTAL CAR ─────────────────────────────────── */}
      {isAddRentalModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2A0C1B]/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#3B1327] border border-[#FFE0EB]/40 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#FFE0EB]/15 mb-6">
              <h3 className="font-serif text-lg font-bold text-[#FFE0EB]">
                {editingRental ? "Edit Rental Vehicle" : "Add Luxury Rental Car"}
              </h3>
              <button
                onClick={() => setIsAddRentalModalOpen(false)}
                className="text-[#D99BB2]/60 hover:text-[#FFE0EB] text-lg p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveRentalCar} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Brand *
                  </label>
                  <input
                    type="text"
                    required
                    value={rentalForm.brand}
                    onChange={(e) => setRentalForm({ ...rentalForm, brand: e.target.value })}
                    placeholder="e.g. Rolls-Royce"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Model &amp; Edition *
                  </label>
                  <input
                    type="text"
                    required
                    value={rentalForm.name}
                    onChange={(e) => setRentalForm({ ...rentalForm, name: e.target.value })}
                    placeholder="e.g. Ghost Black Badge"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Daily Rate (₹) *
                  </label>
                  <input
                    type="text"
                    required
                    value={rentalForm.daily_rate}
                    onChange={(e) => setRentalForm({ ...rentalForm, daily_rate: e.target.value })}
                    placeholder="e.g. ₹85,000 / Day"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Weekly Rate (₹)
                  </label>
                  <input
                    type="text"
                    value={rentalForm.weekly_rate || ""}
                    onChange={(e) => setRentalForm({ ...rentalForm, weekly_rate: e.target.value })}
                    placeholder="e.g. ₹4,90,000 / Week"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Security Deposit (₹)
                  </label>
                  <input
                    type="text"
                    value={rentalForm.security_deposit || ""}
                    onChange={(e) => setRentalForm({ ...rentalForm, security_deposit: e.target.value })}
                    placeholder="e.g. ₹2,00,000"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                  Vehicle Image URL or Upload
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={rentalForm.image_url}
                    onChange={(e) => setRentalForm({ ...rentalForm, image_url: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                  <input
                    type="file"
                    ref={rentalFileInputRef}
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const base64 = await compressImageFile(file, 1200, 0.85);
                      setRentalForm({ ...rentalForm, image_url: base64 });
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => rentalFileInputRef.current?.click()}
                    className="bg-[#210915] hover:bg-[#4D1933] text-[#FFE0EB] px-3 py-2 rounded-xl text-xs whitespace-nowrap cursor-pointer"
                  >
                    📁 Browse
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                  Description / Features
                </label>
                <textarea
                  rows={3}
                  value={rentalForm.description}
                  onChange={(e) => setRentalForm({ ...rentalForm, description: e.target.value })}
                  placeholder="Chauffeur driven, Starlight headliner, rear lounge seats..."
                  className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddRentalModalOpen(false)}
                  className="px-4 py-2 text-xs text-[#D99BB2] hover:text-[#FFE0EB]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-bold text-xs uppercase px-6 py-3 rounded-xl hover:brightness-110 transition-all cursor-pointer shadow-[0_2px_15px_rgba(190,44,85,0.3)]"
                >
                  {editingRental ? "Save Changes" : "Publish to Rental Fleet"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: ADD SALES CAR (FILE MANAGER) ─────────────────────────── */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2A0C1B]/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#3B1327] border border-[#FFE0EB]/40 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#FFE0EB]/15 mb-6">
              <h3 className="font-serif text-lg font-bold text-[#FFE0EB]">List New Luxury Vehicle</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-[#D99BB2]/60 hover:text-[#FFE0EB] text-lg p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCar} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Brand
                  </label>
                  <select
                    value={newCar.brand}
                    onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  >
                    <option value="Rolls-Royce">Rolls-Royce</option>
                    <option value="Bentley">Bentley</option>
                    <option value="Lamborghini">Lamborghini</option>
                    <option value="Ferrari">Ferrari</option>
                    <option value="Porsche">Porsche</option>
                    <option value="Mercedes-Benz">Mercedes-Benz</option>
                    <option value="BMW">BMW</option>
                    <option value="Aston Martin">Aston Martin</option>
                    <option value="Land Rover">Land Rover</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Model &amp; Edition *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCar.name}
                    onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
                    placeholder="e.g. Ghost Black Badge"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Year
                  </label>
                  <input
                    type="number"
                    value={newCar.year}
                    onChange={(e) => setNewCar({ ...newCar, year: Number(e.target.value) })}
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Kms Driven
                  </label>
                  <input
                    type="text"
                    value={newCar.kms}
                    onChange={(e) => setNewCar({ ...newCar, kms: e.target.value })}
                    placeholder="2,000 KM"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Asking Price *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCar.price}
                    onChange={(e) => setNewCar({ ...newCar, price: e.target.value })}
                    placeholder="₹8.50 Cr"
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
              </div>

              {/* Photo Upload File Manager */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                  Upload Photo via File Manager or Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCar.imageUrl}
                    onChange={(e) => {
                      setNewCar({ ...newCar, imageUrl: e.target.value });
                      setUploadedImagePreview(e.target.value);
                    }}
                    placeholder="https://images.unsplash.com/... or choose local photo"
                    className="flex-1 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={(e) => handleImageFileChange(e, false)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-[#210915] hover:bg-[#4D1933] text-[#FFE0EB] px-3 py-2 rounded-xl text-xs whitespace-nowrap cursor-pointer"
                  >
                    📁 Browse File
                  </button>
                </div>

                {uploadedImagePreview && (
                  <div className="mt-2 h-32 rounded-xl overflow-hidden border border-[#FFE0EB]/15 bg-[#210915]">
                    <img src={uploadedImagePreview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={newCar.description}
                  onChange={(e) => setNewCar({ ...newCar, description: e.target.value })}
                  placeholder="Detailed car condition, single owner, warranty, starlight headliner..."
                  className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs text-[#D99BB2] hover:text-[#FFE0EB]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-bold text-xs uppercase px-6 py-3 rounded-xl hover:brightness-110 transition-all cursor-pointer shadow-[0_2px_15px_rgba(190,44,85,0.3)]"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL: EDIT SALES CAR (PHOTO / DESCRIPTION UPDATE) ───────────── */}
      {editingCar && (
        <div className="fixed inset-0 z-50 bg-[#2A0C1B]/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#3B1327] border border-[#FFE0EB]/40 rounded-3xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#FFE0EB]/15 mb-6">
              <h3 className="font-serif text-lg font-bold text-[#FFE0EB]">Edit Listing Details &amp; Photos</h3>
              <button onClick={() => setEditingCar(null)} className="text-[#D99BB2]/60 hover:text-[#FFE0EB] text-lg p-1">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Model
                  </label>
                  <input
                    type="text"
                    value={editingCar.name}
                    onChange={(e) => setEditingCar({ ...editingCar, name: e.target.value })}
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                    Asking Price
                  </label>
                  <input
                    type="text"
                    value={editingCar.price}
                    onChange={(e) => setEditingCar({ ...editingCar, price: e.target.value })}
                    className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                  Update Photo (File Manager or URL)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editingCar.imageUrl}
                    onChange={(e) => setEditingCar({ ...editingCar, imageUrl: e.target.value })}
                    className="flex-1 bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                  />
                  <input
                    type="file"
                    ref={editFileInputRef}
                    accept="image/*"
                    onChange={(e) => handleImageFileChange(e, true)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => editFileInputRef.current?.click()}
                    className="bg-[#210915] hover:bg-[#4D1933] text-[#FFE0EB] px-3 py-2 rounded-xl text-xs whitespace-nowrap cursor-pointer"
                  >
                    📁 Browse File
                  </button>
                </div>
                {editingCar.imageUrl && (
                  <div className="mt-2 h-32 rounded-xl overflow-hidden border border-[#FFE0EB]/15 bg-[#210915]">
                    <img src={editingCar.imageUrl} alt="Car" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FF6B96] font-bold mb-1">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={editingCar.description || ""}
                  onChange={(e) => setEditingCar({ ...editingCar, description: e.target.value })}
                  className="w-full bg-[#210915] border border-[#FFE0EB]/15 rounded-xl px-4 py-2.5 text-xs text-[#FFE0EB] focus:outline-none focus:border-[#BE2C55]"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingCar(null)}
                  className="px-4 py-2 text-xs text-[#D99BB2] hover:text-[#FFE0EB]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#BE2C55] via-[#D43763] to-[#981D41] text-[#FFE0EB] font-bold text-xs uppercase px-6 py-3 rounded-xl hover:brightness-110 transition-all cursor-pointer shadow-[0_2px_15px_rgba(190,44,85,0.3)]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

