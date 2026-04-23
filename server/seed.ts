import { storage } from "./storage";

export function seedIfEmpty() {
  const existing = storage.listClients();
  if (existing.length > 0) return;

  console.log("[seed] seeding demo clients & calls...");

  const now = Math.floor(Date.now() / 1000);
  const DAY = 86400;

  const hours = {
    mon: "8am-6pm",
    tue: "8am-6pm",
    wed: "8am-6pm",
    thu: "8am-6pm",
    fri: "8am-6pm",
    sat: "9am-2pm",
    sun: "Closed",
  };

  const mike = storage.createClient({
    businessName: "Mike's Roofing & Gutters",
    ownerName: "Mike Thompson",
    ownerEmail: "mike@mikesroofing.com",
    ownerPhone: "+15125551234",
    businessPhone: "+15125559000",
    services: JSON.stringify(["Roofing", "Gutters", "Siding", "Storm Damage"]),
    hoursJson: JSON.stringify(hours),
    greeting: "Thank you for calling Mike's Roofing & Gutters, how can I help you today?",
    city: "Austin",
    state: "TX",
    subscriptionStatus: "active",
    subscriptionPrice: 199,
    notes: "Priority client. Storm season — high call volume.",
  } as any);
  storage.updateClient(mike.id, {
    retellAgentId: "mock_agent_mikesroof",
    retellPhoneNumber: "+15125559001",
  });

  const premier = storage.createClient({
    businessName: "Premier HVAC Solutions",
    ownerName: "Dana Kim",
    ownerEmail: "dana@premierhvac.com",
    ownerPhone: "+12145552900",
    businessPhone: "+12145550123",
    services: JSON.stringify(["AC Repair", "Heating", "Installation", "Maintenance Plans"]),
    hoursJson: JSON.stringify({
      mon: "7am-7pm",
      tue: "7am-7pm",
      wed: "7am-7pm",
      thu: "7am-7pm",
      fri: "7am-7pm",
      sat: "8am-4pm",
      sun: "Emergency only",
    }),
    greeting: "Thanks for calling Premier HVAC — how can we keep you comfortable today?",
    city: "Dallas",
    state: "TX",
    subscriptionStatus: "active",
    subscriptionPrice: 249,
    notes: "",
  } as any);
  storage.updateClient(premier.id, {
    retellAgentId: "mock_agent_premierhvac",
    retellPhoneNumber: "+12145550124",
  });

  const rodriguez = storage.createClient({
    businessName: "Rodriguez General Contracting",
    ownerName: "Luis Rodriguez",
    ownerEmail: "luis@rodriguezgc.com",
    ownerPhone: "+12105557788",
    businessPhone: "+12105550500",
    services: JSON.stringify(["Remodeling", "Additions", "Decks", "Kitchens", "Bathrooms"]),
    hoursJson: JSON.stringify(hours),
    greeting: "Hi, you've reached Rodriguez General Contracting — how can we help?",
    city: "San Antonio",
    state: "TX",
    subscriptionStatus: "trial",
    subscriptionPrice: 199,
    notes: "Trial started last week. Follow up on conversion.",
  } as any);
  storage.updateClient(rodriguez.id, {
    retellAgentId: "mock_agent_rodriguez",
    retellPhoneNumber: "+12105550501",
  });

  const calls = [
    // Mike's Roofing
    { clientId: mike.id, callerNumber: "+15125557712", duration: 182, intent: "quote_request", summary: "Homeowner in Round Rock requesting a quote for full roof replacement after recent hail. Scheduled estimate for Thursday 10am.", resolved: 1, timestamp: now - 2 * 3600 },
    { clientId: mike.id, callerNumber: "+15125558834", duration: 67, intent: "emergency", summary: "Active roof leak during heavy rain. Texted owner immediately. Caller was advised to place buckets.", resolved: 1, timestamp: now - 5 * 3600 },
    { clientId: mike.id, callerNumber: "+15125551029", duration: 94, intent: "general_inquiry", summary: "Asked about gutter guards pricing. Sent info via text.", resolved: 1, timestamp: now - 26 * 3600 },
    { clientId: mike.id, callerNumber: "+15125552211", duration: 143, intent: "appointment_request", summary: "Follow-up for insurance adjuster meeting. Booked for Monday 2pm.", resolved: 1, timestamp: now - 3 * DAY },
    // Premier HVAC
    { clientId: premier.id, callerNumber: "+12145557001", duration: 221, intent: "appointment_request", summary: "AC not cooling. Booked same-day service 4pm window.", resolved: 1, timestamp: now - 1 * 3600 },
    { clientId: premier.id, callerNumber: "+12145559988", duration: 58, intent: "general_inquiry", summary: "Asked about annual maintenance plan pricing. Emailed brochure.", resolved: 1, timestamp: now - 20 * 3600 },
    { clientId: premier.id, callerNumber: "+12145553344", duration: 310, intent: "quote_request", summary: "New construction HVAC install quote for 2,400 sqft home. Scheduled in-home walkthrough.", resolved: 1, timestamp: now - 2 * DAY },
    { clientId: premier.id, callerNumber: "+12145556677", duration: 89, intent: "emergency", summary: "No heat overnight, elderly resident. Escalated to on-call tech.", resolved: 1, timestamp: now - 5 * DAY },
    // Rodriguez
    { clientId: rodriguez.id, callerNumber: "+12105554400", duration: 198, intent: "quote_request", summary: "Master bath remodel inquiry. Collected scope and budget. Estimate call scheduled.", resolved: 1, timestamp: now - 4 * 3600 },
    { clientId: rodriguez.id, callerNumber: "+12105558822", duration: 74, intent: "general_inquiry", summary: "Asked if they do deck repairs. Confirmed yes, sent portfolio link.", resolved: 1, timestamp: now - 2 * DAY },
  ];

  for (const c of calls) {
    storage.createCallLog(c as any);
  }

  console.log(`[seed] created ${storage.listClients().length} clients, ${storage.listAllCalls().length} calls`);
}
