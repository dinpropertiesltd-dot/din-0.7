
export const MOCK_USERS = [
  {
    id: '1',
    cnic: '33201-1691812-5',
    name: 'Imran Khan',
    email: 'imran.khan@example.pk',
    phone: '0300-3308312',
    role: 'CLIENT',
    status: 'Active',
    password: 'password123'
  },
  {
    id: 'unclaimed-sap-1',
    cnic: '33100-0000000-1',
    name: 'Unclaimed Member',
    email: 'unclaimed@sap.pk',
    phone: '0311-0000000',
    role: 'CLIENT',
    status: 'Inactive',
    password: ''
  },
  {
    id: 'admin',
    cnic: '00000-0000000-0',
    name: 'System Admin',
    email: 'admin@dinproperties.com.pk',
    phone: '0000-0000000',
    role: 'ADMIN',
    status: 'Active',
    password: 'password123'
  }
];

const sampleTransactions = [
  { seq: 1, transid: 1, line_id: 0, shortname: "DGFD1-01001", duedate: "26-May-23", receivable: 765000, u_intno: 1, u_intname: "BOOKING", transtype: "13", itemcode: "DGFD1-01001", plottype: "Residential", currency: "PKR", description: "10 Marla", doctotal: 7750000, status: "Paid", balance: 0, amount_paid: 765000, receipt_date: "26-May-23", mode: "Cash", surcharge: 0, balduedeb: 0, paysrc: 0 },
  { seq: 2, transid: 2, line_id: 0, shortname: "DGFD1-01001", duedate: "26-May-23", receivable: 785000, u_intno: 2, u_intname: "CONFIRMATION", transtype: "13", itemcode: "DGFD1-01001", plottype: "Residential", currency: "PKR", description: "10 Marla", doctotal: 7750000, status: "Paid", balance: 0, amount_paid: 785000, receipt_date: "26-May-23", mode: "Cash", surcharge: 0, balduedeb: 0, paysrc: 0 },
  { seq: 3, transid: 3, line_id: 0, shortname: "DGFD1-01001", duedate: "10-Nov-24", receivable: 47000, u_intno: 3, u_intname: "INSTALLMENT", transtype: "13", itemcode: "DGFD1-01001", plottype: "Residential", currency: "PKR", description: "10 Marla", doctotal: 7750000, status: "Paid", balance: 0, amount_paid: 47000, receipt_date: "03-Sep-24", mode: "Cash", surcharge: 0, balduedeb: 0, paysrc: 0 },
  { seq: 13, transid: 17, line_id: 0, shortname: "DGFD1-01001", duedate: "10-Jan-26", receivable: 47000, u_intno: 17, u_intname: "INSTALLMENT", transtype: "13", itemcode: "DGFD1-01001", plottype: "Residential", currency: "PKR", description: "10 Marla", doctotal: 7750000, status: "Unpaid", balance: 47000, amount_paid: 0, receipt_date: "", mode: "", surcharge: 0, balduedeb: 47000, paysrc: 0 },
];

export const MOCK_FILES = [
  {
    fileNo: 'DGFD1-01001',
    currencyNo: 'HY3342788',
    plotSize: '10 Marla-Residential',
    plotValue: 7750000,
    balance: 5140000,
    receivable: 7750000,
    totalReceivable: 7750000,
    paymentReceived: 2610000,
    surcharge: 2775,
    overdue: 0,
    ownerName: 'Imran Khan',
    ownerCNIC: '33201-1691812-5',
    fatherName: 'Abdul Rehman',
    cellNo: '0300-3308312',
    regDate: '04-Sep-2024',
    address: 'House No 23-E, Din Gardens, Chiniot.',
    plotNo: '-', block: '-', park: '-', corner: '-', mainBoulevard: '-',
    transactions: sampleTransactions
  }
];

export const MOCK_NOTICES = [
  { id: '1', title: 'Extension Notice - Policies for Discounts', content: 'Updated Corporate Policies on Balloting, Possessions, Surcharges & Special Discounts etc.', date: '19-Apr-2024', type: 'Policy' },
];

export const MOCK_MESSAGES = [
  { 
    id: '1', 
    senderId: 'admin',
    senderName: 'Sales Admin', 
    receiverId: 'ALL',
    subject: 'Welcome to DIN Properties Portal', 
    body: 'Dear Valued Member, welcome to our new customer portal.', 
    date: '2024-05-10', 
    isRead: false,
    type: 'Broadcast'
  }
];
