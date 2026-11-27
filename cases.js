window.CASES=[
 {
  "title": "The Empty Frame",
  "tag": "Art theft",
  "level": 1,
  "place": "Hawthorne Gallery · 21:05",
  "brief": "At closing, the curator discovers a celebrated miniature has vanished. The frame is still mounted, the alarm never sounded, and four people were in the gallery during the final hour. Determine who removed it and when.",
  "people": [
   [
    "Mara Vale",
    "Curator",
    "I sealed the gallery at 20:30. I was in the office afterward."
   ],
   [
    "Eli Cross",
    "Photographer",
    "I photographed the empty frame after the alarm was reported."
   ],
   [
    "Nina Bell",
    "Restoration assistant",
    "I collected my tool bag at 20:15 and left. I never touched the display."
   ],
   [
    "Jon Reed",
    "Security officer",
    "I was at the entrance checking the evening visitor list."
   ]
  ],
  "e": [
   [
    "Closing photograph",
    "Photo · 20:12",
    "The painting is visibly in its frame. A restoration trolley is parked beside it."
   ],
   [
    "Alarm log",
    "System record",
    "The display sensor was in authorized maintenance mode from 20:14 to 20:19; no other interruptions occurred."
   ],
   [
    "Maintenance register",
    "Document",
    "Only Nina's signed maintenance credential was active during that interval. The credential was checked against her staff portrait."
   ],
   [
    "Exit camera",
    "CCTV · 20:21",
    "Nina exits carrying a rigid flat portfolio. The other staff leave later."
   ],
   [
    "Office call",
    "Audio · 20:14–20:24",
    "Mara is visible on a recorded video meeting in the office throughout the maintenance period."
   ],
   [
    "Photo metadata",
    "Digital record · 21:06",
    "Eli's photograph of the empty frame was taken after the discovery, as stated."
   ],
   [
    "Inventory receipt",
    "Document · 20:09",
    "The security officer signed for a parcel at the entrance; the entrance camera confirms his presence until 20:25."
   ],
   [
    "Recovered object",
    "Forensics",
    "The missing miniature was found inside Nina's numbered portfolio in the staff locker. The inventory serial matches."
   ]
  ],
  "d": [
   [
    "Which interval permits the removal?",
    [
     "Before 20:12",
     "20:14–20:19",
     "After 21:05"
    ],
    1,
    [
     0,
     1
    ],
    "The painting was present at 20:12 and maintenance provided the documented window."
   ],
   [
    "Whose account of their movements is contradicted?",
    [
     "Jon",
     "Nina",
     "Eli"
    ],
    1,
    [
     2,
     3
    ],
    "The credential and exit camera place Nina at the display after she claimed to have left."
   ]
  ],
  "v": [
   2,
   [
    "An authorized maintenance visit concealed the removal.",
    "The painting was never in the frame.",
    "A visitor removed it after closing."
   ],
   0,
   [
    2,
    7
   ],
   "Nina's verified credential places her at the display during the only open interval, and her portfolio contained the uniquely identified painting."
  ],
  "hint": "Start with the last confirmed sighting and the alarm's maintenance window."
 },
 {
  "title": "The Silent Bell",
  "tag": "False alarm",
  "level": 1,
  "place": "St. Orlan School · 09:00",
  "brief": "An evacuation bell rings during an examination. Staff suspect a student prank, but the panel records no manual alarm. Find the actual trigger.",
  "people": [
   [
    "Tessa Lim",
    "Student",
    "I was taking the exam and did not leave."
   ],
   [
    "Owen Pike",
    "Caretaker",
    "I finished the scheduled system test yesterday."
   ],
   [
    "Automatic schedule",
    "Possible system cause",
    "The controller runs approved recurring tests."
   ],
   [
    "Iris Chen",
    "Teacher",
    "I was supervising the exam when the bell rang."
   ]
  ],
  "e": [
   [
    "Panel history",
    "Log · 09:00",
    "Source: schedule TEST-04. Manual alarm input count: zero."
   ],
   [
    "Exam attendance",
    "Document",
    "Tessa and Iris are both visible on the classroom camera from 08:45 until evacuation."
   ],
   [
    "Controller clock",
    "Diagnostics",
    "Clock agrees with the network time server within one second."
   ],
   [
    "Test calendar",
    "Configuration",
    "TEST-04 repeats every Friday at 09:00. Today is Friday."
   ],
   [
    "Work order",
    "Document",
    "Owen completed yesterday's test; the repeating schedule was not disabled because it was an approved standing test."
   ],
   [
    "Weather report",
    "Record",
    "No storm or power interruption occurred during the morning."
   ],
   [
    "Panel audit",
    "Log",
    "No configuration changes or new user sessions occurred in the last week."
   ],
   [
    "Bell inspection",
    "Technical report",
    "Hardware is intact and reproduced the scheduled alert in a controlled test."
   ]
  ],
  "d": [
   [
    "What initiated the bell?",
    [
     "A manual switch",
     "A power outage",
     "The scheduled test"
    ],
    2,
    [
     0,
     3
    ],
    "The source identifier matches the recurring test."
   ],
   [
    "Is the event explained by a wrong clock?",
    [
     "No, the clock was correct",
     "Yes, the clock was an hour fast",
     "There is no way to tell"
    ],
    0,
    [
     2,
     3
    ],
    "The calibrated clock and the calendar establish a correctly timed event."
   ]
  ],
  "v": [
   2,
   [
    "A student pressed a switch.",
    "The approved recurring test executed automatically.",
    "The bell malfunctioned."
   ],
   1,
   [
    0,
    3
   ],
   "There was no prank: the controller executed its documented recurring test."
  ],
  "hint": "Compare the source identifier with the schedule, not just the people."
 },
 {
  "title": "The Missing Ledger",
  "tag": "Document fraud",
  "level": 2,
  "place": "North Quay Office · 16:40",
  "brief": "A supplier's invoice disappears from a shared accounting folder just before an audit. Someone claims the server lost it. Trace the actual deletion.",
  "people": [
   [
    "Arun Moss",
    "Accountant",
    "I was reconciling the supplier accounts, not deleting files."
   ],
   [
    "Dina Shore",
    "IT technician",
    "I was repairing a printer on another floor."
   ],
   [
    "Luca Hayes",
    "Buyer",
    "I uploaded the invoice yesterday; I was away today."
   ],
   [
    "Ruth Ames",
    "Auditor",
    "I opened the folder and reported the missing document."
   ]
  ],
  "e": [
   [
    "Backup snapshot",
    "Archive · 15:00",
    "Invoice Q-718 was present and its checksum was recorded."
   ],
   [
    "File audit",
    "Log · 15:42",
    "Q-718 deleted in session AC-09 from workstation A12. The event is a user deletion, not a storage error."
   ],
   [
    "Session register",
    "Log",
    "AC-09 belongs to Arun's authenticated session; his workstation is A12."
   ],
   [
    "Desk camera",
    "CCTV · 15:40–15:45",
    "Arun alone uses A12 throughout the deletion interval."
   ],
   [
    "Invoice copy",
    "Document",
    "Q-718 lists a duplicate supplier payment approved by Arun."
   ],
   [
    "Printer ticket",
    "Support record",
    "Dina's repair is recorded on floor 3 from 15:30–16:00."
   ],
   [
    "Access report",
    "Log",
    "Luca's account has no login today; Ruth's first session starts at 16:35."
   ],
   [
    "Storage diagnostics",
    "Report",
    "All disks are healthy. No other file losses were recorded."
   ]
  ],
  "d": [
   [
    "What happened to the invoice?",
    [
     "The file never existed",
     "It was deleted by a user",
     "The disk failed"
    ],
    1,
    [
     0,
     1
    ],
    "The snapshot proves existence and the audit records a user deletion."
   ],
   [
    "Who actually operated the implicated session?",
    [
     "Ruth",
     "Dina",
     "Arun"
    ],
    2,
    [
     2,
     3
    ],
    "The session assignment and camera independently identify Arun."
   ]
  ],
  "v": [
   0,
   [
    "To conceal a duplicate payment he approved.",
    "To repair a damaged disk.",
    "To recover an old version."
   ],
   0,
   [
    3,
    4
   ],
   "Arun operated the workstation at deletion time and the missing invoice documented his duplicate payment approval."
  ],
  "hint": "Account ownership alone is not proof; find who was physically at the terminal."
 },
 {
  "title": "A Room Without Footsteps",
  "tag": "Disappearance",
  "level": 2,
  "place": "Hotel Meridian · 07:20",
  "brief": "A guest is reported missing from a locked hotel room. The corridor camera shows no departure under the guest's name. A worried companion alleges abduction. Establish what actually happened.",
  "people": [
   [
    "Lea Hart",
    "Travel companion",
    "She never planned to leave without me."
   ],
   [
    "Ben Rowan",
    "Concierge",
    "I did not see her after midnight."
   ],
   [
    "Mila Stone",
    "Missing guest",
    "Her last message said she needed a quiet morning."
   ],
   [
    "Noah Wells",
    "Housekeeper",
    "The room was empty when I arrived."
   ]
  ],
  "e": [
   [
    "Room inspection",
    "Scene report",
    "Luggage, passport and jacket are absent. No damage or signs of a struggle."
   ],
   [
    "Lift camera",
    "CCTV · 05:42",
    "A guest matching Mila carries her luggage into the public lift and speaks calmly to the concierge."
   ],
   [
    "Concierge receipt",
    "Record · 05:45",
    "Taxi booking signed by Mila; destination: central station."
   ],
   [
    "Station ticket",
    "Document",
    "Mila purchased a ticket using her own card at 06:02."
   ],
   [
    "Train boarding scan",
    "Record · 06:18",
    "Mila's ticket was scanned; platform video independently confirms she boarded alone."
   ],
   [
    "Room key log",
    "Log",
    "Mila's key was used to leave at 05:40. No other entry occurred until housekeeping."
   ],
   [
    "Companion message",
    "Chat · previous night",
    "Mila wrote: 'I need space. I'll go home early tomorrow; please don't follow me.'"
   ],
   [
    "Welfare check",
    "Police note · 08:10",
    "Mila confirmed she arrived safely and had chosen to leave. She requested privacy."
   ]
  ],
  "d": [
   [
    "How did Mila leave the room?",
    [
     "Using her own key and the lift",
     "Through an unknown passage",
     "She was never in the hotel"
    ],
    0,
    [
     1,
     5
    ],
    "The key log and lift video establish a normal voluntary exit."
   ],
   [
    "Was the train journey corroborated?",
    [
     "Only by the companion",
     "No",
     "Yes, ticket and boarding records"
    ],
    2,
    [
     3,
     4
    ],
    "Payment and boarding records independently corroborate the trip."
   ]
  ],
  "v": [
   2,
   [
    "Abduction by the concierge.",
    "A voluntary early departure.",
    "Housekeeping hid the guest."
   ],
   1,
   [
    6,
    7
   ],
   "Mila announced her intention and independently confirmed that she left voluntarily and safely."
  ],
  "hint": "A missing person is not necessarily a victim of a crime. Follow the verified travel records."
 },
 {
  "title": "The Clockmaker's Alibi",
  "tag": "Museum theft",
  "level": 3,
  "place": "Old Observatory · 18:10",
  "brief": "A historic pocket watch is missing. The main corridor camera shows a suspect passing at 17:49, but a witness swears the display was intact at 17:55. Reconcile the contradictory clocks.",
  "people": [
   [
    "Ada Wynn",
    "Guide",
    "I saw the watch at 17:55 by my radio clock."
   ],
   [
    "Felix Ward",
    "Collector",
    "The corridor camera puts me there before the theft."
   ],
   [
    "Gio Beck",
    "Technician",
    "The corridor camera clock has been unreliable."
   ],
   [
    "Hana Quill",
    "Archivist",
    "I was signing off inventory in the annex."
   ]
  ],
  "e": [
   [
    "Witness note",
    "Statement",
    "Ada checked the watch at 17:55 on her radio-synchronized clock."
   ],
   [
    "Case sensor",
    "Log · 17:58–17:59",
    "The display was opened; server time is accurate."
   ],
   [
    "Corridor camera",
    "CCTV · displayed 17:49",
    "Felix enters the display alcove. He exits at displayed 17:51."
   ],
   [
    "Clock comparison",
    "Technical report",
    "At server time 18:10 the corridor camera displayed 18:00; it is ten minutes slow throughout the recording."
   ],
   [
    "Annex camera",
    "CCTV · 17:50–18:04",
    "Hana and Gio remain in the annex, visible together."
   ],
   [
    "Exit search",
    "Forensics",
    "The uniquely engraved missing watch is found in Felix's coat lining."
   ],
   [
    "Visitor ticket",
    "Record",
    "Felix entered the building at 17:30, independently confirmed."
   ],
   [
    "Guide radio",
    "Log · 17:57–18:01",
    "Ada responds to a call from the east stairwell; video places her there."
   ]
  ],
  "d": [
   [
    "What is the true time Felix entered the alcove?",
    [
     "17:39",
     "17:49",
     "17:59"
    ],
    2,
    [
     2,
     3
    ],
    "The camera is ten minutes slow; add ten minutes."
   ],
   [
    "Does Felix's corrected visit overlap the opening?",
    [
     "Yes, at 17:59",
     "No, it ended before 17:55",
     "Only if the server is wrong"
    ],
    0,
    [
     1,
     3
    ],
    "Corrected arrival coincides with the final minute of the opening window."
   ]
  ],
  "v": [
   1,
   [
    "A guide invented the last sighting.",
    "A clock offset made the collector's visit appear earlier.",
    "The display sensor was faulty."
   ],
   1,
   [
    3,
    5
   ],
   "Felix's apparent alibi depended on the slow camera, and the engraved watch was recovered from his coat."
  ],
  "hint": "Convert all timestamps to the same time standard before interpreting them."
 },
 {
  "title": "The Flooded Archive",
  "tag": "Accidental damage",
  "level": 3,
  "place": "Municipal Archives · 06:30",
  "brief": "Rare documents are soaked overnight. The manager suspects someone deliberately flooded the room after a dispute. Determine whether the damage was intentional.",
  "people": [
   [
    "Cora Nash",
    "Archivist",
    "I left after closing; the room was dry."
   ],
   [
    "Evan Dale",
    "Contractor",
    "I was scheduled for a different building."
   ],
   [
    "Water system",
    "Possible infrastructure cause",
    "An automatic water supply serves the building."
   ],
   [
    "Jules Kerr",
    "Custodian",
    "I noticed water when I opened up."
   ]
  ],
  "e": [
   [
    "Moisture sensor",
    "Log · 02:13",
    "First wetness recorded directly under the ceiling pipe, before floor sensors triggered."
   ],
   [
    "Water meter",
    "Log",
    "Continuous abnormal flow began at 02:12; no manual water outlet was used."
   ],
   [
    "Pipe inspection",
    "Technical report",
    "A failed aged connector was found above the wet area; no evidence of tampering."
   ],
   [
    "Maintenance history",
    "Document",
    "A previous inspection noted corrosion and recommended replacement."
   ],
   [
    "Door audit",
    "Log",
    "No room access between Cora's departure at 18:02 and Jules's entry at 06:29."
   ],
   [
    "Contractor GPS",
    "Work record",
    "Evan's confirmed job location was a different building until 03:30."
   ],
   [
    "Rain gauge",
    "Weather",
    "No rainfall overnight; roof inspection is dry."
   ],
   [
    "Material assessment",
    "Lab report",
    "Fracture surface shows progressive corrosion consistent with long-term wear, not a fresh external cut."
   ]
  ],
  "d": [
   [
    "Where did the water first appear?",
    [
     "From the door",
     "Below the ceiling pipe",
     "Through the roof"
    ],
    1,
    [
     0,
     2
    ],
    "The first sensor and failed connector point to the ceiling pipe."
   ],
   [
    "What supports deterioration rather than sabotage?",
    [
     "Previous corrosion warning and fracture assessment",
     "The custodian's suspicion",
     "The absence of rain alone"
    ],
    0,
    [
     3,
     7
    ],
    "Maintenance history and physical analysis establish long-term deterioration."
   ]
  ],
  "v": [
   2,
   [
    "Deliberate flooding by a contractor.",
    "Rain entered through the roof.",
    "A deteriorated connector failed overnight."
   ],
   2,
   [
    2,
    7
   ],
   "The failed connector and corrosion assessment support accidental infrastructure failure."
  ],
  "hint": "Separate the path of the water from the question of intent."
 },
 {
  "title": "The Double Receipt",
  "tag": "Financial fraud",
  "level": 3,
  "place": "Cedar Market · 19:15",
  "brief": "A charity stall's cash deposit is short. Two receipts carry the same transaction number but different amounts. Identify who altered the record and why.",
  "people": [
   [
    "Mina Fox",
    "Cashier",
    "I counted the full amount and printed the receipt."
   ],
   [
    "Pavel Grey",
    "Volunteer",
    "I never used the accounts tablet."
   ],
   [
    "Sera Vale",
    "Treasurer",
    "I only reviewed the total after the stall closed."
   ],
   [
    "Theo Marsh",
    "Organizer",
    "I witnessed the original cash count."
   ]
  ],
  "e": [
   [
    "Original receipt",
    "Photo · 18:02",
    "Transaction R-39 totals 18,500; Theo's photo contains the printer serial."
   ],
   [
    "Final report",
    "Document · 18:26",
    "R-39 now totals 15,500; the transaction number is unchanged."
   ],
   [
    "Edit log",
    "System record · 18:22",
    "A manual amount change was made from session TR-2."
   ],
   [
    "Account register",
    "Document",
    "TR-2 belongs to Sera; the tablet requires her biometric confirmation for editing."
   ],
   [
    "Tablet video",
    "CCTV · 18:22",
    "Sera is the only person using the accounts tablet during the edit."
   ],
   [
    "Cash handover",
    "Signed record · 18:09",
    "Mina and Theo counted and sealed 18,500; serial seal later opened by Sera for deposit."
   ],
   [
    "Bank slip",
    "Document · 18:40",
    "Only 15,500 was deposited. No fee was charged."
   ],
   [
    "Recovery record",
    "Police inventory",
    "The missing 3,000 is recovered from Sera's personal cash envelope, identifiable by the recorded note serials."
   ]
  ],
  "d": [
   [
    "What discrepancy is documented?",
    [
     "Duplicate transaction number, reduced amount",
     "Two independent sales",
     "A bank fee"
    ],
    0,
    [
     0,
     1
    ],
    "The same receipt number has different values in original and final records."
   ],
   [
    "Who made the edit?",
    [
     "Mina",
     "Theo",
     "Sera"
    ],
    2,
    [
     3,
     4
    ],
    "Biometric session and camera independently establish Sera's action."
   ]
  ],
  "v": [
   2,
   [
    "A bank processing fee.",
    "A legitimate refund.",
    "She reduced the recorded amount to conceal missing cash."
   ],
   2,
   [
    4,
    7
   ],
   "The edit and recovery tie Sera to the missing funds and altered report."
  ],
  "hint": "Find the original record before trusting the final report."
 },
 {
  "title": "The Last Broadcast",
  "tag": "Digital impersonation",
  "level": 4,
  "place": "Radio Seven · 22:00",
  "brief": "A recorded announcement falsely claims the station is closing. The host denies authorizing it. Distinguish between a genuine announcement, technical accident, and impersonation.",
  "people": [
   [
    "Dax Rowe",
    "Host",
    "I was on a live interview elsewhere."
   ],
   [
    "Lina Frost",
    "Producer",
    "I was exporting the weather segment."
   ],
   [
    "Milo Crane",
    "Former editor",
    "I no longer had access to the broadcast tools."
   ],
   [
    "Nora Vale",
    "Engineer",
    "The automation ran the queued audio as configured."
   ]
  ],
  "e": [
   [
    "Broadcast log",
    "System record · 21:55",
    "File CLOSE_FINAL.wav was queued manually at 21:43 and played normally."
   ],
   [
    "Audio provenance",
    "Analysis",
    "The announcement contains several spliced phrases copied from older public episodes; it was not a continuous recording."
   ],
   [
    "Host interview",
    "Independent video · 21:35–22:05",
    "Dax is continuously visible in a live interview at another station."
   ],
   [
    "Upload audit",
    "Log",
    "CLOSE_FINAL.wav was uploaded by a temporary contractor credential at 21:41."
   ],
   [
    "Credential issuance",
    "Register",
    "The temporary credential was issued to Milo for a one-off archive job and remained valid."
   ],
   [
    "Entry camera",
    "CCTV · 21:39–21:45",
    "Milo operates the upload workstation alone."
   ],
   [
    "Export history",
    "Log",
    "Lina exported WEATHER.wav only; hash differs from the false announcement."
   ],
   [
    "Editor project",
    "Recovered file",
    "Milo's work folder contains the source snippets and final export matching the broadcast file's hash."
   ]
  ],
  "d": [
   [
    "Was the message a genuine continuous host recording?",
    [
     "Yes",
     "No, it was assembled from old clips",
     "Unknown because it was broadcast"
    ],
    1,
    [
     1,
     2
    ],
    "The splice analysis and independent interview contradict a newly recorded statement."
   ],
   [
    "Which person controlled the upload?",
    [
     "Nora",
     "Milo",
     "Lina"
    ],
    1,
    [
     4,
     5
    ],
    "Credential issuance and physical footage identify Milo."
   ]
  ],
  "v": [
   2,
   [
    "A fabricated announcement was manually queued using Milo's still-valid credential.",
    "The host announced closure live.",
    "The automation spontaneously generated speech."
   ],
   0,
   [
    5,
    7
   ],
   "Milo is seen at the upload station and his project matches the broadcast file exactly."
  ],
  "hint": "A valid credential proves access, not necessarily identity. Seek independent corroboration."
 },
 {
  "title": "The Unsent Letter",
  "tag": "Forgery",
  "level": 4,
  "place": "Ashbourne Estate · 14:00",
  "brief": "A disputed letter supposedly signed by a recently retired director authorizes a valuable collection transfer. Determine whether it is authentic and identify the source.",
  "people": [
   [
    "Ivo Dean",
    "Former director",
    "I never signed the authorization."
   ],
   [
    "Keira Holt",
    "Assistant",
    "I printed the letter at the director's instruction."
   ],
   [
    "Lars Finch",
    "Beneficiary",
    "I received the letter by email and trusted it."
   ],
   [
    "Mae Lorne",
    "Registrar",
    "I questioned the document after noticing the date."
   ]
  ],
  "e": [
   [
    "Disputed letter",
    "Document",
    "Dated 12 October, signed with a printed image, authorizes transfer to Lars."
   ],
   [
    "Retirement archive",
    "Record",
    "Ivo's signing authority ended on 30 September; all authorizations after that date require the registrar."
   ],
   [
    "Signature analysis",
    "Forensics",
    "The signature image is pixel-identical to the signature in an old public brochure, including scanning artifacts."
   ],
   [
    "Print audit",
    "Log · 12 October 10:14",
    "The disputed document was printed from Keira's workstation."
   ],
   [
    "Desk camera",
    "CCTV · 10:10–10:20",
    "Keira is the only person operating that workstation."
   ],
   [
    "Email headers",
    "Digital record",
    "The letter attachment originated from Keira's account, not Ivo's; its hash matches the print file."
   ],
   [
    "Calendar record",
    "Document",
    "Ivo was on a verified overseas trip on 12 October."
   ],
   [
    "Draft history",
    "Recovered file",
    "Keira's draft contains the imported brochure signature and an unsent note requesting a commission for arranging the transfer."
   ]
  ],
  "d": [
   [
    "What establishes that the signature was copied?",
    [
     "It is printed in black",
     "The director was retired",
     "Pixel-identical brochure artifacts"
    ],
    2,
    [
     0,
     2
    ],
    "The matching image artifacts establish copying rather than a fresh signature."
   ],
   [
    "Was Ivo authorized on the letter date?",
    [
     "No, his authority had ended",
     "Yes, he owned the estate",
     "Unknown"
    ],
    0,
    [
     0,
     1
    ],
    "The letter is dated after the end of signing authority."
   ]
  ],
  "v": [
   1,
   [
    "Keira assembled a false authorization to arrange a paid transfer.",
    "Lars received an authentic authorization.",
    "Mae changed the date accidentally."
   ],
   0,
   [
    5,
    7
   ],
   "The sent attachment and draft history identify Keira and the proposed commission."
  ],
  "hint": "A familiar signature and an apparently valid date are separate questions."
 },
 {
  "title": "The Midnight Shipment",
  "tag": "Cargo diversion",
  "level": 4,
  "place": "Dock 14 · 00:40",
  "brief": "A sealed crate is missing from its destination manifest. A driver says it was never loaded. A receiving clerk says the vehicle arrived empty. Reconstruct the shipment.",
  "people": [
   [
    "Rafi Cole",
    "Driver",
    "The crate was never put on my truck."
   ],
   [
    "Sana Brook",
    "Loader",
    "I scanned the crate and watched it enter the truck."
   ],
   [
    "Tarin West",
    "Dispatcher",
    "I only assigned the normal route."
   ],
   [
    "Uma Lake",
    "Receiving clerk",
    "The crate was absent when I opened the truck."
   ]
  ],
  "e": [
   [
    "Loading scan",
    "Record · 22:03",
    "Crate C-81 scanned onto truck T-6. Weight increased by the expected 420 kg."
   ],
   [
    "Loading camera",
    "CCTV · 22:04",
    "The uniquely numbered crate is visible inside T-6; Rafi watches the loading."
   ],
   [
    "Route log",
    "GPS",
    "T-6 stops at an unapproved depot between 23:08 and 23:24."
   ],
   [
    "Dispatch manifest",
    "Document",
    "Approved route has no depot stop. No revised dispatch order exists."
   ],
   [
    "Depot camera",
    "CCTV · 23:15",
    "Rafi supervises C-81 being unloaded from T-6 at the depot."
   ],
   [
    "Arrival inspection",
    "Document · 00:12",
    "Uma records C-81 missing; truck weight is 420 kg below departure weight."
   ],
   [
    "Depot receipt",
    "Document",
    "C-81 is signed in under Rafi's name; serial and seal match the missing crate."
   ],
   [
    "Recovery report",
    "Inventory",
    "C-81 recovered intact from the unapproved depot; no evidence of loss during transport."
   ]
  ],
  "d": [
   [
    "Was C-81 originally loaded?",
    [
     "Yes, by scan and camera",
     "No, only a manifest exists",
     "The scan was at the destination"
    ],
    0,
    [
     0,
     1
    ],
    "Independent weight and video confirm loading."
   ],
   [
    "Where did the documented diversion occur?",
    [
     "At the receiving dock",
     "At the unapproved depot",
     "Before departure"
    ],
    1,
    [
     2,
     4
    ],
    "The GPS stop and depot video match the location and unloading."
   ]
  ],
  "v": [
   0,
   [
    "A loading error caused the crate to remain behind.",
    "The receiving clerk misplaced it.",
    "Rafi diverted the crate to an unauthorized depot."
   ],
   2,
   [
    4,
    6
   ],
   "The video and signed receipt establish Rafi's involvement in the unauthorized unloading."
  ],
  "hint": "Trace physical custody from loading to recovery; a manifest is not the same as a movement."
 },
 {
  "title": "The Glass Garden",
  "tag": "Environmental mystery",
  "level": 5,
  "place": "Glasshouse No. 3 · 08:00",
  "brief": "An entire row of rare plants wilts overnight. Staff accuse a rival researcher of sabotage. Determine the immediate cause from sensor records, laboratory results and system settings.",
  "people": [
   [
    "Vera Finch",
    "Researcher",
    "I was studying a competing variety, not this row."
   ],
   [
    "Wes Holt",
    "Gardener",
    "I watered the plants as scheduled."
   ],
   [
    "Climate controller",
    "Possible system cause",
    "The glasshouse runs automatic ventilation."
   ],
   [
    "Yara Stone",
    "Lab assistant",
    "I collected samples after the damage."
   ]
  ],
  "e": [
   [
    "Plant samples",
    "Lab",
    "No pathogens or unusual chemical residues. Tissue damage is consistent with prolonged heat exposure."
   ],
   [
    "Temperature trace",
    "Sensor",
    "Row 3 exceeded its normal temperature for four hours overnight; adjacent rows stayed normal."
   ],
   [
    "Ventilation history",
    "Controller log",
    "Row 3's vent remained closed throughout the heat excursion. Other rows ventilated normally."
   ],
   [
    "Configuration comparison",
    "Audit",
    "Row 3 was set to winter mode months earlier and never switched back; the profile suppresses normal summer ventilation."
   ],
   [
    "Weather station",
    "Record",
    "An unusually warm overnight air mass arrived at midnight."
   ],
   [
    "Access log",
    "Record",
    "Vera was not present overnight. No staff entered between 20:00 and 07:00."
   ],
   [
    "Water records",
    "Log",
    "Irrigation delivered the scheduled volume to all rows. Soil moisture readings are normal."
   ],
   [
    "Controlled reproduction",
    "Report",
    "In a later supervised test, the same profile kept the vent closed under matching temperatures. Restoring the correct profile restored ventilation."
   ]
  ],
  "d": [
   [
    "What immediate stressor damaged the plants?",
    [
     "Infection",
     "Heat exposure",
     "Lack of irrigation"
    ],
    1,
    [
     0,
     1
    ],
    "The laboratory findings and sensor trace independently support overheating."
   ],
   [
    "Why did the affected row fail to cool?",
    [
     "Water pressure fell",
     "Someone entered overnight",
     "The outdated climate profile kept the vent closed"
    ],
    2,
    [
     2,
     3
    ],
    "The vent state and profile explain the localized exposure."
   ]
  ],
  "v": [
   2,
   [
    "Deliberate chemical contamination.",
    "An outdated automatic climate setting caused prolonged overheating.",
    "A contagious plant disease."
   ],
   1,
   [
    3,
    7
   ],
   "The configuration comparison and controlled reproduction explain the failure without evidence of sabotage."
  ],
  "hint": "A rival's motive is not evidence of action. Establish a causal chain from configuration to damage."
 },
 {
  "title": "The Phantom Verdict",
  "tag": "Final investigation",
  "level": 5,
  "place": "Ravenscourt Research Institute · 23:59",
  "brief": "A prize-winning research report is exposed as containing fabricated measurements. Three staff members had access, and the project lead's name appears on the final version. Reconstruct the data lineage and determine who substituted the false measurements.",
  "people": [
   [
    "Anya Reed",
    "Project lead",
    "I approved the draft that used the original instrument readings."
   ],
   [
    "Bastian Crow",
    "Data analyst",
    "I only reformatted the table; I never changed any measurements."
   ],
   [
    "Celine Moss",
    "Instrument operator",
    "I exported the raw readings and archived them."
   ],
   [
    "Dev Patel",
    "Reviewer",
    "I noticed the pattern and reported it after submission."
   ]
  ],
  "e": [
   [
    "Raw instrument archive",
    "Signed data · 18:00",
    "Original readings are 14.2, 15.8, 13.9, 16.1. The archive checksum is independently verified."
   ],
   [
    "Approved draft",
    "Version 17 · 19:10",
    "Anya's signed draft contains the original readings; its hash is timestamped."
   ],
   [
    "Submitted report",
    "Version 19 · 21:20",
    "Values are 21.0, 22.0, 23.0, 24.0. All differ from the instrument archive."
   ],
   [
    "Version comparison",
    "Diff",
    "Version 18 changed the four numeric cells. Version 19 only modified the title page."
   ],
   [
    "Edit audit",
    "Log · 20:02",
    "Version 18 was saved by account BA-4 from workstation W-11."
   ],
   [
    "Session evidence",
    "CCTV and access",
    "Bastian alone uses W-11 from 19:55 to 20:07; his biometric session BA-4 was active."
   ],
   [
    "Notebook recovery",
    "Local document",
    "Bastian's notes contain the four replacement values and a comment about reaching the prize threshold."
   ],
   [
    "Reviewer record",
    "Email · 22:03",
    "Dev first downloaded version 19 after submission and immediately reported the discrepancy."
   ],
   [
    "Operator log",
    "Instrument record",
    "Celine's only export is the signed raw archive; no later instrument measurements exist."
   ],
   [
    "Final authorization",
    "Audit",
    "Anya approved version 17 only. The submission system attached her name to later versions automatically."
   ]
  ],
  "d": [
   [
    "Which version first introduced fabricated values?",
    [
     "Version 17",
     "Version 19",
     "Version 18"
    ],
    2,
    [
     2,
     3
    ],
    "The comparison identifies the numeric changes in version 18."
   ],
   [
    "Does Anya's name on the final report establish approval of the changes?",
    [
     "No, her signed approval predates the changes",
     "Yes, a title page is conclusive",
     "Yes, she operated the instrument"
    ],
    0,
    [
     1,
     9
    ],
    "The signed draft and authorization record show approval of version 17 only."
   ],
   [
    "Who physically controlled the editing session?",
    [
     "Celine",
     "Bastian",
     "Dev"
    ],
    1,
    [
     4,
     5
    ],
    "The edit audit and independent session evidence identify Bastian."
   ]
  ],
  "v": [
   1,
   [
    "The analyst substituted values to reach the prize threshold.",
    "The instrument produced a second set of measurements.",
    "The lead knowingly approved the altered report."
   ],
   0,
   [
    5,
    6
   ],
   "Bastian controlled the editing session, and his notes document the exact fabricated values and incentive. The version history excludes the other proposed explanations."
  ],
  "hint": "Treat signatures, version histories and physical session evidence as distinct links in the chain."
 }
];
