// ============================================================
// Amdox ERP - Complete Mock Data
// ============================================================

// ------------------------------------------------------------
// Departments (20)
// ------------------------------------------------------------
export const departments = [
  { id: 'dept_001', name: 'Engineering', head: 'Aarav Sharma', employeeCount: 48, budget: 45000000, color: '#4F46E5' },
  { id: 'dept_002', name: 'Marketing', head: 'Priya Patel', employeeCount: 22, budget: 15000000, color: '#06B6D4' },
  { id: 'dept_003', name: 'Sales', head: 'Rajesh Verma', employeeCount: 35, budget: 20000000, color: '#10B981' },
  { id: 'dept_004', name: 'Human Resources', head: 'Ananya Singh', employeeCount: 12, budget: 8000000, color: '#F59E0B' },
  { id: 'dept_005', name: 'Finance', head: 'Vikram Gupta', employeeCount: 18, budget: 12000000, color: '#EF4444' },
  { id: 'dept_006', name: 'Operations', head: 'Meera Reddy', employeeCount: 25, budget: 18000000, color: '#8B5CF6' },
  { id: 'dept_007', name: 'Product Design', head: 'Arjun Joshi', employeeCount: 15, budget: 10000000, color: '#EC4899' },
  { id: 'dept_008', name: 'Legal', head: 'Kavita Nair', employeeCount: 8, budget: 6000000, color: '#14B8A6' },
  { id: 'dept_009', name: 'Customer Support', head: 'Sanjay Mehta', employeeCount: 30, budget: 10000000, color: '#F97316' },
  { id: 'dept_010', name: 'Research & Development', head: 'Deepika Desai', employeeCount: 20, budget: 35000000, color: '#6366F1' },
  { id: 'dept_011', name: 'Business Development', head: 'Rahul Agarwal', employeeCount: 10, budget: 12000000, color: '#A855F7' },
  { id: 'dept_012', name: 'Quality Assurance', head: 'Sunita Tiwari', employeeCount: 16, budget: 7000000, color: '#22C55E' },
  { id: 'dept_013', name: 'Information Technology', head: 'Amit Mishra', employeeCount: 14, budget: 10000000, color: '#3B82F6' },
  { id: 'dept_014', name: 'Procurement', head: 'Geeta Pandey', employeeCount: 9, budget: 5500000, color: '#E11D48' },
  { id: 'dept_015', name: 'Logistics', head: 'Manoj Choudhury', employeeCount: 22, budget: 15000000, color: '#0E7490' },
  { id: 'dept_016', name: 'Corporate Communications', head: 'Nisha Chauhan', employeeCount: 7, budget: 5000000, color: '#7C3AED' },
  { id: 'dept_017', name: 'Compliance', head: 'Vikas Kapoor', employeeCount: 6, budget: 7000000, color: '#DC2626' },
  { id: 'dept_018', name: 'Strategy', head: 'Rohit Thakur', employeeCount: 8, budget: 10000000, color: '#D97706' },
  { id: 'dept_019', name: 'Corporate Affairs', head: 'Anjali Bhat', employeeCount: 5, budget: 5000000, color: '#0891B2' },
  { id: 'dept_020', name: 'Training & Development', head: 'Karan Acharya', employeeCount: 10, budget: 6000000, color: '#059669' },
];

// ------------------------------------------------------------
// Employees (105)
// ------------------------------------------------------------
export const employees = [
  // --- Admin (4) ---
  { id: 'emp_001', name: 'Aditya Malhotra', email: 'aditya.malhotra@amdox.com', phone: '+91-9876543210', department: 'Strategy', role: 'Admin', designation: 'Chief Executive Officer', status: 'Active', joiningDate: '2018-03-01', salary: 4500000, performanceScore: 98, attendance: 99, avatar: null, address: '42, Ambani Bhavan, Altamount Road, Mumbai, Maharashtra - 400026' },
  { id: 'emp_002', name: 'Vikram Rathore', email: 'vikram.rathore@amdox.com', phone: '+91-9876543211', department: 'Engineering', role: 'Admin', designation: 'Chief Technology Officer', status: 'Active', joiningDate: '2018-03-15', salary: 4200000, performanceScore: 96, attendance: 98, avatar: null, address: '15, Tech Park, Whitefield, Bangalore, Karnataka - 560066' },
  { id: 'emp_003', name: 'Megha Srinivasan', email: 'megha.srinivasan@amdox.com', phone: '+91-9876543212', department: 'Finance', role: 'Admin', designation: 'Chief Financial Officer', status: 'Active', joiningDate: '2018-04-01', salary: 4200000, performanceScore: 95, attendance: 100, avatar: null, address: '88, Finance Towers, Marine Drive, Mumbai, Maharashtra - 400020' },
  { id: 'emp_004', name: 'Rohan Deshmukh', email: 'rohan.deshmukh@amdox.com', phone: '+91-9876543213', department: 'Operations', role: 'Admin', designation: 'Chief Operating Officer', status: 'Active', joiningDate: '2018-06-01', salary: 4000000, performanceScore: 94, attendance: 97, avatar: null, address: '202, Green Acres, Koregaon Park, Pune, Maharashtra - 411001' },

  // --- Engineering (12) ---
  { id: 'emp_005', name: 'Aarav Sharma', email: 'aarav.sharma@amdox.com', phone: '+91-9876543214', department: 'Engineering', role: 'Manager', designation: 'VP of Engineering', status: 'Active', joiningDate: '2019-01-10', salary: 3200000, performanceScore: 93, attendance: 97, avatar: null, address: '101, Lake View Apartments, HSR Layout, Bangalore - 560102' },
  { id: 'emp_006', name: 'Ishita Mehta', email: 'ishita.mehta@amdox.com', phone: '+91-9876543215', department: 'Engineering', role: 'Manager', designation: 'Engineering Manager', status: 'Active', joiningDate: '2019-04-15', salary: 2800000, performanceScore: 91, attendance: 96, avatar: null, address: '45, Palm Grove, Electronic City, Bangalore - 560100' },
  { id: 'emp_007', name: 'Ravi Kumar', email: 'ravi.kumar@amdox.com', phone: '+91-9876543216', department: 'Engineering', role: 'Employee', designation: 'Senior Software Engineer', status: 'Active', joiningDate: '2020-03-01', salary: 2200000, performanceScore: 90, attendance: 95, avatar: null, address: '78, IT Colony, Phase 2, Noida, UP - 201301' },
  { id: 'emp_008', name: 'Priyanka Reddy', email: 'priyanka.reddy@amdox.com', phone: '+91-9876543217', department: 'Engineering', role: 'Employee', designation: 'Software Engineer', status: 'Active', joiningDate: '2021-06-15', salary: 1500000, performanceScore: 87, attendance: 93, avatar: null, address: '56, Cyber City, Gachibowli, Hyderabad - 500032' },
  { id: 'emp_009', name: 'Arvind Nair', email: 'arvind.nair@amdox.com', phone: '+91-9876543218', department: 'Engineering', role: 'Employee', designation: 'Software Engineer', status: 'Active', joiningDate: '2021-08-01', salary: 1400000, performanceScore: 85, attendance: 92, avatar: null, address: '33, Technopark Campus, Trivandrum, Kerala - 695581' },
  { id: 'emp_010', name: 'Sneha Joshi', email: 'sneha.joshi@amdox.com', phone: '+91-9876543219', department: 'Engineering', role: 'Employee', designation: 'Frontend Developer', status: 'Active', joiningDate: '2022-01-10', salary: 1200000, performanceScore: 88, attendance: 94, avatar: null, address: '12, IT Hub, Hinjewadi, Pune - 411057' },
  { id: 'emp_011', name: 'Karthik Iyer', email: 'karthik.iyer@amdox.com', phone: '+91-9876543220', department: 'Engineering', role: 'Employee', designation: 'Backend Developer', status: 'Active', joiningDate: '2022-03-01', salary: 1300000, performanceScore: 86, attendance: 91, avatar: null, address: '89, DLF IT Park, Rajarhat, Kolkata - 700156' },
  { id: 'emp_012', name: 'Divya Kaur', email: 'divya.kaur@amdox.com', phone: '+91-9876543221', department: 'Engineering', role: 'Employee', designation: 'DevOps Engineer', status: 'Active', joiningDate: '2022-06-20', salary: 1600000, performanceScore: 84, attendance: 90, avatar: null, address: '27, Tech Valley, Manesar, Gurugram - 122052' },
  { id: 'emp_013', name: 'Siddharth Chopra', email: 'siddharth.chopra@amdox.com', phone: '+91-9876543222', department: 'Engineering', role: 'Employee', designation: 'Junior Software Engineer', status: 'Active', joiningDate: '2023-04-01', salary: 800000, performanceScore: 82, attendance: 89, avatar: null, address: '301, Silicon Oasis, Indore, MP - 452010' },
  { id: 'emp_014', name: 'Neha Agarwal', email: 'neha.agarwal@amdox.com', phone: '+91-9876543223', department: 'Engineering', role: 'Employee', designation: 'Software Engineer', status: 'Probation', joiningDate: '2024-01-02', salary: 900000, performanceScore: 78, attendance: 88, avatar: null, address: '5, IT Park, Nagpur, Maharashtra - 440022' },
  { id: 'emp_015', name: 'Chetan Bhat', email: 'chetan.bhat@amdox.com', phone: '+91-9876543224', department: 'Engineering', role: 'Employee', designation: 'Software Engineer', status: 'On Leave', joiningDate: '2022-09-01', salary: 1250000, performanceScore: 83, attendance: 85, avatar: null, address: '112, Ecospace, Bellandur, Bangalore - 560103' },
  { id: 'emp_016', name: 'Lakshmi Prasad', email: 'lakshmi.prasad@amdox.com', phone: '+91-9876543225', department: 'Engineering', role: 'Employee', designation: 'Senior Software Engineer', status: 'Active', joiningDate: '2020-09-15', salary: 2100000, performanceScore: 89, attendance: 94, avatar: null, address: '67, Mindspace, Madhapur, Hyderabad - 500081' },

  // --- Marketing (7) ---
  { id: 'emp_017', name: 'Priya Patel', email: 'priya.patel@amdox.com', phone: '+91-9876543226', department: 'Marketing', role: 'Manager', designation: 'VP of Marketing', status: 'Active', joiningDate: '2019-03-01', salary: 2800000, performanceScore: 92, attendance: 97, avatar: null, address: '22, Corporate House, SG Highway, Ahmedabad - 380054' },
  { id: 'emp_018', name: 'Amit Shah', email: 'amit.shah@amdox.com', phone: '+91-9876543227', department: 'Marketing', role: 'Manager', designation: 'Brand Manager', status: 'Active', joiningDate: '2020-02-01', salary: 1800000, performanceScore: 88, attendance: 94, avatar: null, address: '44, Business Park, Andheri East, Mumbai - 400093' },
  { id: 'emp_019', name: 'Shreya Das', email: 'shreya.das@amdox.com', phone: '+91-9876543228', department: 'Marketing', role: 'Employee', designation: 'Digital Marketing Specialist', status: 'Active', joiningDate: '2021-07-01', salary: 1000000, performanceScore: 86, attendance: 92, avatar: null, address: '9, Lake Town, Kolkata - 700089' },
  { id: 'emp_020', name: 'Varun Saxena', email: 'varun.saxena@amdox.com', phone: '+91-9876543229', department: 'Marketing', role: 'Employee', designation: 'Content Strategist', status: 'Active', joiningDate: '2022-04-15', salary: 950000, performanceScore: 84, attendance: 90, avatar: null, address: '18, Media Hub, Sector 62, Noida - 201309' },
  { id: 'emp_021', name: 'Kavya Menon', email: 'kavya.menon@amdox.com', phone: '+91-9876543230', department: 'Marketing', role: 'Employee', designation: 'SEO Analyst', status: 'Probation', joiningDate: '2024-02-01', salary: 700000, performanceScore: 76, attendance: 87, avatar: null, address: '23, Info Park, Kakkanad, Kochi - 682030' },
  { id: 'emp_022', name: 'Raj Kapoor', email: 'raj.kapoor@amdox.com', phone: '+91-9876543231', department: 'Marketing', role: 'Employee', designation: 'Marketing Coordinator', status: 'Active', joiningDate: '2021-11-01', salary: 850000, performanceScore: 81, attendance: 91, avatar: null, address: '56, Commercial Plaza, Connaught Place, New Delhi - 110001' },
  { id: 'emp_023', name: 'Manish Yadav', email: 'manish.yadav@amdox.com', phone: '+91-9876543232', department: 'Marketing', role: 'Employee', designation: 'Social Media Manager', status: 'On Leave', joiningDate: '2022-08-01', salary: 900000, performanceScore: 80, attendance: 83, avatar: null, address: '7, Creative Hub, BKC, Mumbai - 400051' },

  // --- Sales (10) ---
  { id: 'emp_024', name: 'Rajesh Verma', email: 'rajesh.verma@amdox.com', phone: '+91-9876543233', department: 'Sales', role: 'Manager', designation: 'VP of Sales', status: 'Active', joiningDate: '2019-02-01', salary: 3000000, performanceScore: 93, attendance: 97, avatar: null, address: '1, Carlton Towers, MG Road, Bangalore - 560001' },
  { id: 'emp_025', name: 'Pooja Singh', email: 'pooja.singh@amdox.com', phone: '+91-9876543234', department: 'Sales', role: 'Manager', designation: 'Regional Sales Manager', status: 'Active', joiningDate: '2020-05-01', salary: 2000000, performanceScore: 90, attendance: 95, avatar: null, address: '34, Corporate Park, Wakad, Pune - 411057' },
  { id: 'emp_026', name: 'Vivek Oberoi', email: 'vivek.oberoi@amdox.com', phone: '+91-9876543235', department: 'Sales', role: 'Employee', designation: 'Senior Sales Executive', status: 'Active', joiningDate: '2020-08-15', salary: 1400000, performanceScore: 89, attendance: 93, avatar: null, address: '76, Commerce Centre, Jail Road, Delhi - 110058' },
  { id: 'emp_027', name: 'Ankit Jain', email: 'ankit.jain@amdox.com', phone: '+91-9876543236', department: 'Sales', role: 'Employee', designation: 'Sales Executive', status: 'Active', joiningDate: '2021-03-01', salary: 1000000, performanceScore: 85, attendance: 91, avatar: null, address: '12, Spaze IT Park, Sector 21, Gurugram - 122016' },
  { id: 'emp_028', name: 'Ritu Bansal', email: 'ritu.bansal@amdox.com', phone: '+91-9876543237', department: 'Sales', role: 'Employee', designation: 'Sales Executive', status: 'Active', joiningDate: '2021-09-01', salary: 950000, performanceScore: 83, attendance: 90, avatar: null, address: '88, World Trade Center, Kharadi, Pune - 411014' },
  { id: 'emp_029', name: 'Gaurav Arora', email: 'gaurav.arora@amdox.com', phone: '+91-9876543238', department: 'Sales', role: 'Employee', designation: 'Business Development Executive', status: 'Active', joiningDate: '2022-02-15', salary: 900000, performanceScore: 82, attendance: 89, avatar: null, address: '45, Tech Hub, Salt Lake City, Kolkata - 700091' },
  { id: 'emp_030', name: 'Swati Sinha', email: 'swati.sinha@amdox.com', phone: '+91-9876543239', department: 'Sales', role: 'Employee', designation: 'Account Manager', status: 'Active', joiningDate: '2022-07-01', salary: 1100000, performanceScore: 87, attendance: 93, avatar: null, address: '67, Business Bay, Bandra East, Mumbai - 400051' },
  { id: 'emp_031', name: 'Deepak Bhatia', email: 'deepak.bhatia@amdox.com', phone: '+91-9876543240', department: 'Sales', role: 'Employee', designation: 'Sales Executive', status: 'Terminated', joiningDate: '2019-06-01', salary: 850000, performanceScore: 65, attendance: 78, avatar: null, address: '9, Industrial Area, Bhiwandi, Thane - 421302' },
  { id: 'emp_032', name: 'Harish Luthra', email: 'harish.luthra@amdox.com', phone: '+91-9876543241', department: 'Sales', role: 'Employee', designation: 'Sales Representative', status: 'On Leave', joiningDate: '2022-11-01', salary: 800000, performanceScore: 79, attendance: 82, avatar: null, address: '32, Downtown Plaza, Civil Lines, Jaipur - 302006' },
  { id: 'emp_033', name: 'Nandini Rao', email: 'nandini.rao@amdox.com', phone: '+91-9876543242', department: 'Sales', role: 'Employee', designation: 'Sales Coordinator', status: 'Probation', joiningDate: '2024-01-15', salary: 650000, performanceScore: 75, attendance: 86, avatar: null, address: '15, Commercial Street, Shivajinagar, Bangalore - 560051' },
  // --- HR (5) ---
  { id: 'emp_034', name: 'Ananya Singh', email: 'ananya.singh@amdox.com', phone: '+91-9876543243', department: 'Human Resources', role: 'Manager', designation: 'VP of Human Resources', status: 'Active', joiningDate: '2019-04-01', salary: 2500000, performanceScore: 92, attendance: 98, avatar: null, address: '55, HR Towers, Viman Nagar, Pune - 411014' },
  { id: 'emp_035', name: 'Rahul Tiwari', email: 'rahul.tiwari@amdox.com', phone: '+91-9876543244', department: 'Human Resources', role: 'Manager', designation: 'HR Manager', status: 'Active', joiningDate: '2020-01-15', salary: 1600000, performanceScore: 88, attendance: 95, avatar: null, address: '28, Corporate Enclave, Patto, Panaji - 403001' },
  { id: 'emp_036', name: 'Neelam Mishra', email: 'neelam.mishra@amdox.com', phone: '+91-9876543245', department: 'Human Resources', role: 'Employee', designation: 'HR Executive', status: 'Active', joiningDate: '2021-05-01', salary: 800000, performanceScore: 84, attendance: 92, avatar: null, address: '19, Business Hub, Navi Mumbai - 400703' },
  { id: 'emp_037', name: 'Kiran Pandey', email: 'kiran.pandey@amdox.com', phone: '+91-9876543246', department: 'Human Resources', role: 'Employee', designation: 'Talent Acquisition Specialist', status: 'Active', joiningDate: '2022-05-01', salary: 900000, performanceScore: 83, attendance: 91, avatar: null, address: '42, Lake City, Bhopal, MP - 462001' },
  { id: 'emp_038', name: 'Yashwant Chauhan', email: 'yashwant.chauhan@amdox.com', phone: '+91-9876543247', department: 'Human Resources', role: 'Employee', designation: 'HR Coordinator', status: 'Probation', joiningDate: '2024-02-15', salary: 550000, performanceScore: 74, attendance: 85, avatar: null, address: '8, Office Park, Sector 18, Chandigarh - 160018' },

  // --- Finance (6) ---
  { id: 'emp_039', name: 'Vikram Gupta', email: 'vikram.gupta@amdox.com', phone: '+91-9876543248', department: 'Finance', role: 'Manager', designation: 'Finance Director', status: 'Active', joiningDate: '2019-01-01', salary: 3000000, performanceScore: 94, attendance: 99, avatar: null, address: '71, Financial District, Gachibowli, Hyderabad - 500032' },
  { id: 'emp_040', name: 'Shreya Trivedi', email: 'shreya.trivedi@amdox.com', phone: '+91-9876543249', department: 'Finance', role: 'Manager', designation: 'Finance Manager', status: 'Active', joiningDate: '2020-04-01', salary: 1800000, performanceScore: 89, attendance: 96, avatar: null, address: '16, Money Square, Lower Parel, Mumbai - 400013' },
  { id: 'emp_041', name: 'Prakash Shukla', email: 'prakash.shukla@amdox.com', phone: '+91-9876543250', department: 'Finance', role: 'Employee', designation: 'Accountant', status: 'Active', joiningDate: '2021-02-01', salary: 700000, performanceScore: 86, attendance: 94, avatar: null, address: '55, Finance Colony, BTM Layout, Bangalore - 560029' },
  { id: 'emp_042', name: 'Nisha Agrawal', email: 'nisha.agrawal@amdox.com', phone: '+91-9876543251', department: 'Finance', role: 'Employee', designation: 'Financial Analyst', status: 'Active', joiningDate: '2021-10-01', salary: 1100000, performanceScore: 87, attendance: 93, avatar: null, address: '33, Tower Plaza, CBD Belapur, Navi Mumbai - 400614' },
  { id: 'emp_043', name: 'Rajendra Khandelwal', email: 'rajendra.khandelwal@amdox.com', phone: '+91-9876543252', department: 'Finance', role: 'Employee', designation: 'Accounts Executive', status: 'Active', joiningDate: '2022-03-15', salary: 750000, performanceScore: 81, attendance: 90, avatar: null, address: '22, Business District, Indore, MP - 452010' },
  { id: 'emp_044', name: 'Jyoti Gulati', email: 'jyoti.gulati@amdox.com', phone: '+91-9876543253', department: 'Finance', role: 'Employee', designation: 'Payroll Specialist', status: 'On Leave', joiningDate: '2022-09-15', salary: 800000, performanceScore: 80, attendance: 84, avatar: null, address: '12, Corporate Zone, Sector 29, Gurugram - 122001' },

  // --- Operations (8) ---
  { id: 'emp_045', name: 'Meera Reddy', email: 'meera.reddy@amdox.com', phone: '+91-9876543254', department: 'Operations', role: 'Manager', designation: 'Operations Director', status: 'Active', joiningDate: '2019-05-01', salary: 2600000, performanceScore: 91, attendance: 97, avatar: null, address: '45, Logistics Park, Hyderabad, Telangana - 500084' },
  { id: 'emp_046', name: 'Sandeep Wadhwa', email: 'sandeep.wadhwa@amdox.com', phone: '+91-9876543255', department: 'Operations', role: 'Manager', designation: 'Operations Manager', status: 'Active', joiningDate: '2020-07-01', salary: 1700000, performanceScore: 87, attendance: 94, avatar: null, address: '78, Industrial Estate, Guindy, Chennai - 600032' },
  { id: 'emp_047', name: 'Maya Kulkarni', email: 'maya.kulkarni@amdox.com', phone: '+91-9876543256', department: 'Operations', role: 'Employee', designation: 'Operations Executive', status: 'Active', joiningDate: '2021-04-01', salary: 750000, performanceScore: 84, attendance: 91, avatar: null, address: '23, Work Bay, Baner, Pune - 411045' },
  { id: 'emp_048', name: 'Rohit Shetty', email: 'rohit.shetty@amdox.com', phone: '+91-9876543257', department: 'Operations', role: 'Employee', designation: 'Supply Chain Analyst', status: 'Active', joiningDate: '2021-12-01', salary: 950000, performanceScore: 83, attendance: 90, avatar: null, address: '9, Industrial Zone, Peenya, Bangalore - 560058' },
  { id: 'emp_049', name: 'Anuradha Dubey', email: 'anuradha.dubey@amdox.com', phone: '+91-9876543258', department: 'Operations', role: 'Employee', designation: 'Process Analyst', status: 'On Leave', joiningDate: '2022-06-01', salary: 850000, performanceScore: 79, attendance: 81, avatar: null, address: '66, Tech Park, Perungudi, Chennai - 600096' },
  { id: 'emp_050', name: 'Jitendra Soni', email: 'jitendra.soni@amdox.com', phone: '+91-9876543259', department: 'Operations', role: 'Employee', designation: 'Operations Coordinator', status: 'Active', joiningDate: '2022-10-01', salary: 700000, performanceScore: 80, attendance: 89, avatar: null, address: '31, Business Centre, Vashi, Navi Mumbai - 400703' },
  { id: 'emp_051', name: 'Shweta Banerjee', email: 'shweta.banerjee@amdox.com', phone: '+91-9876543260', department: 'Operations', role: 'Employee', designation: 'Logistics Coordinator', status: 'Active', joiningDate: '2023-01-15', salary: 650000, performanceScore: 82, attendance: 92, avatar: null, address: '11, Corporate Park, Salt Lake, Kolkata - 700091' },
  { id: 'emp_052', name: 'Dinesh Thakur', email: 'dinesh.thakur@amdox.com', phone: '+91-9876543261', department: 'Operations', role: 'Employee', designation: 'Operations Associate', status: 'Terminated', joiningDate: '2020-10-01', salary: 500000, performanceScore: 62, attendance: 76, avatar: null, address: '89, Industrial Area, Ludhiana, Punjab - 141003' },

  // --- Product Design (5) ---
  { id: 'emp_053', name: 'Arjun Joshi', email: 'arjun.joshi@amdox.com', phone: '+91-9876543262', department: 'Product Design', role: 'Manager', designation: 'Design Director', status: 'Active', joiningDate: '2019-08-01', salary: 2400000, performanceScore: 92, attendance: 96, avatar: null, address: '17, Design District, Koramangala, Bangalore - 560034' },
  { id: 'emp_054', name: 'Tanvi Kapoor', email: 'tanvi.kapoor@amdox.com', phone: '+91-9876543263', department: 'Product Design', role: 'Employee', designation: 'Senior UI/UX Designer', status: 'Active', joiningDate: '2020-11-15', salary: 1600000, performanceScore: 90, attendance: 94, avatar: null, address: '44, Creative Lane, JP Nagar, Bangalore - 560078' },
  { id: 'emp_055', name: 'Zubin Mehta', email: 'zubin.mehta@amdox.com', phone: '+91-9876543264', department: 'Product Design', role: 'Employee', designation: 'UX Researcher', status: 'Active', joiningDate: '2021-08-01', salary: 1100000, performanceScore: 85, attendance: 91, avatar: null, address: '29, Design Studio, Andheri West, Mumbai - 400053' },
  { id: 'emp_056', name: 'Pallavi Bhat', email: 'pallavi.bhat@amdox.com', phone: '+91-9876543265', department: 'Product Design', role: 'Employee', designation: 'Product Designer', status: 'Probation', joiningDate: '2024-01-02', salary: 800000, performanceScore: 77, attendance: 87, avatar: null, address: '6, Art District, Kothrud, Pune - 411038' },
  { id: 'emp_057', name: 'Nikhil Ghosh', email: 'nikhil.ghosh@amdox.com', phone: '+91-9876543266', department: 'Product Design', role: 'Employee', designation: 'Visual Designer', status: 'Active', joiningDate: '2022-12-01', salary: 900000, performanceScore: 81, attendance: 89, avatar: null, address: '38, Creative Towers, Ballygunge, Kolkata - 700019' },

  // --- Legal (3) ---
  { id: 'emp_058', name: 'Kavita Nair', email: 'kavita.nair@amdox.com', phone: '+91-9876543267', department: 'Legal', role: 'Manager', designation: 'General Counsel', status: 'Active', joiningDate: '2019-09-01', salary: 3200000, performanceScore: 95, attendance: 98, avatar: null, address: '10, Legal Chambers, Churchgate, Mumbai - 400020' },
  { id: 'emp_059', name: 'Abhishek Pillai', email: 'abhishek.pillai@amdox.com', phone: '+91-9876543268', department: 'Legal', role: 'Employee', designation: 'Legal Counsel', status: 'Active', joiningDate: '2021-01-15', salary: 1400000, performanceScore: 88, attendance: 95, avatar: null, address: '52, Bar Council Colony, Dwarka, New Delhi - 110075' },
  { id: 'emp_060', name: 'Sonia Chatterjee', email: 'sonia.chatterjee@amdox.com', phone: '+91-9876543269', department: 'Legal', role: 'Employee', designation: 'Compliance Officer', status: 'Active', joiningDate: '2022-04-01', salary: 1000000, performanceScore: 84, attendance: 93, avatar: null, address: '27, Law Square, Fort, Mumbai - 400001' },

  // --- Customer Support (9) ---
  { id: 'emp_061', name: 'Sanjay Mehta', email: 'sanjay.mehta@amdox.com', phone: '+91-9876543270', department: 'Customer Support', role: 'Manager', designation: 'Support Director', status: 'Active', joiningDate: '2019-11-01', salary: 2200000, performanceScore: 90, attendance: 97, avatar: null, address: '14, Service Road, Electronic City, Bangalore - 560100' },
  { id: 'emp_062', name: 'Preeti Rana', email: 'preeti.rana@amdox.com', phone: '+91-9876543271', department: 'Customer Support', role: 'Manager', designation: 'Support Manager', status: 'Active', joiningDate: '2020-06-15', salary: 1400000, performanceScore: 87, attendance: 94, avatar: null, address: '88, Help Centre, Sector 44, Gurugram - 122003' },
  { id: 'emp_063', name: 'Suman Bose', email: 'suman.bose@amdox.com', phone: '+91-9876543272', department: 'Customer Support', role: 'Employee', designation: 'Senior Support Executive', status: 'Active', joiningDate: '2021-03-15', salary: 700000, performanceScore: 85, attendance: 92, avatar: null, address: '7, Customer Hub, Worli, Mumbai - 400018' },
  { id: 'emp_064', name: 'Mandeep Kaur', email: 'mandeep.kaur@amdox.com', phone: '+91-9876543273', department: 'Customer Support', role: 'Employee', designation: 'Support Executive', status: 'Active', joiningDate: '2021-10-01', salary: 550000, performanceScore: 83, attendance: 91, avatar: null, address: '23, Response Centre, Chandigarh - 160002' },
  { id: 'emp_065', name: 'Farhan Qureshi', email: 'farhan.qureshi@amdox.com', phone: '+91-9876543274', department: 'Customer Support', role: 'Employee', designation: 'Support Executive', status: 'Active', joiningDate: '2022-02-01', salary: 500000, performanceScore: 81, attendance: 90, avatar: null, address: '45, Service Plaza, Bhopal, MP - 462001' },
  { id: 'emp_066', name: 'Lalita Menon', email: 'lalita.menon@amdox.com', phone: '+91-9876543275', department: 'Customer Support', role: 'Employee', designation: 'Customer Care Executive', status: 'On Leave', joiningDate: '2022-08-15', salary: 450000, performanceScore: 78, attendance: 82, avatar: null, address: '56, Helpdesk Road, Nagpur, Maharashtra - 440001' },
  { id: 'emp_067', name: 'Omkar Joshi', email: 'omkar.joshi@amdox.com', phone: '+91-9876543276', department: 'Customer Support', role: 'Employee', designation: 'Technical Support Engineer', status: 'Active', joiningDate: '2023-03-01', salary: 650000, performanceScore: 82, attendance: 89, avatar: null, address: '9, Tech Support Hub, Hinjewadi, Pune - 411057' },
  { id: 'emp_068', name: 'Rashmi Patil', email: 'rashmi.patil@amdox.com', phone: '+91-9876543277', department: 'Customer Support', role: 'Employee', designation: 'Support Executive', status: 'Probation', joiningDate: '2024-01-22', salary: 400000, performanceScore: 73, attendance: 84, avatar: null, address: '12, Service Centre, Kolhapur, Maharashtra - 416001' },
  { id: 'emp_069', name: 'Tarun Bhatia', email: 'tarun.bhatia@amdox.com', phone: '+91-9876543278', department: 'Customer Support', role: 'Employee', designation: 'Support Executive', status: 'Terminated', joiningDate: '2020-01-15', salary: 450000, performanceScore: 60, attendance: 75, avatar: null, address: '34, Old Market, Amritsar, Punjab - 143001' },

  // --- R&D (7) ---
  { id: 'emp_070', name: 'Deepika Desai', email: 'deepika.desai@amdox.com', phone: '+91-9876543279', department: 'Research & Development', role: 'Manager', designation: 'R&D Director', status: 'Active', joiningDate: '2019-07-01', salary: 3100000, performanceScore: 94, attendance: 97, avatar: null, address: '22, Innovation Lab, Whitefield, Bangalore - 560066' },
  { id: 'emp_071', name: 'Naveen Hegde', email: 'naveen.hegde@amdox.com', phone: '+91-9876543280', department: 'Research & Development', role: 'Employee', designation: 'Research Scientist', status: 'Active', joiningDate: '2020-09-01', salary: 1800000, performanceScore: 91, attendance: 95, avatar: null, address: '56, Research Park, IIT Madras, Chennai - 600036' },
  { id: 'emp_072', name: 'Pranav Kamath', email: 'pranav.kamath@amdox.com', phone: '+91-9876543281', department: 'Research & Development', role: 'Employee', designation: 'Data Scientist', status: 'Active', joiningDate: '2021-06-01', salary: 1700000, performanceScore: 89, attendance: 93, avatar: null, address: '11, AI Hub, HSR Layout, Bangalore - 560102' },
  { id: 'emp_073', name: 'Asha Iyengar', email: 'asha.iyengar@amdox.com', phone: '+91-9876543282', department: 'Research & Development', role: 'Employee', designation: 'Research Associate', status: 'Active', joiningDate: '2022-01-01', salary: 900000, performanceScore: 84, attendance: 91, avatar: null, address: '78, Science Block, MG Road, Pune - 411001' },
  { id: 'emp_074', name: 'Govind Rajan', email: 'govind.rajan@amdox.com', phone: '+91-9876543283', department: 'Research & Development', role: 'Employee', designation: 'ML Engineer', status: 'Active', joiningDate: '2022-07-15', salary: 1500000, performanceScore: 86, attendance: 92, avatar: null, address: '34, Deep Learning Street, Madhapur, Hyderabad - 500081' },
  { id: 'emp_075', name: 'Hema Shankar', email: 'hema.shankar@amdox.com', phone: '+91-9876543284', department: 'Research & Development', role: 'Employee', designation: 'Research Intern', status: 'On Leave', joiningDate: '2023-06-01', salary: 350000, performanceScore: 77, attendance: 80, avatar: null, address: '5, Campus Lab, VIT, Vellore - 632014' },
  { id: 'emp_076', name: 'Vijay Srinivasan', email: 'vijay.srinivasan@amdox.com', phone: '+91-9876543285', department: 'Research & Development', role: 'Employee', designation: 'Prototype Engineer', status: 'Active', joiningDate: '2022-11-01', salary: 1200000, performanceScore: 83, attendance: 90, avatar: null, address: '23, Innovation Centre, Thane, Maharashtra - 400604' },
  // --- Business Development (4) ---
  { id: 'emp_077', name: 'Rahul Agarwal', email: 'rahul.agarwal@amdox.com', phone: '+91-9876543286', department: 'Business Development', role: 'Manager', designation: 'BD Director', status: 'Active', joiningDate: '2019-10-01', salary: 2500000, performanceScore: 91, attendance: 96, avatar: null, address: '47, Corporate Centre, Bandra Kurla Complex, Mumbai - 400051' },
  { id: 'emp_078', name: 'Shalini Bajaj', email: 'shalini.bajaj@amdox.com', phone: '+91-9876543287', department: 'Business Development', role: 'Employee', designation: 'Business Development Manager', status: 'Active', joiningDate: '2021-02-01', salary: 1400000, performanceScore: 87, attendance: 93, avatar: null, address: '19, Trade Tower, Nehru Place, New Delhi - 110019' },
  { id: 'emp_079', name: 'Karan Garg', email: 'karan.garg@amdox.com', phone: '+91-9876543288', department: 'Business Development', role: 'Employee', designation: 'BD Executive', status: 'Active', joiningDate: '2022-05-15', salary: 800000, performanceScore: 82, attendance: 90, avatar: null, address: '63, Market Square, Sector 62, Noida - 201309' },
  { id: 'emp_080', name: 'Trisha Sen', email: 'trisha.sen@amdox.com', phone: '+91-9876543289', department: 'Business Development', role: 'Employee', designation: 'Partnership Coordinator', status: 'Terminated', joiningDate: '2021-07-01', salary: 600000, performanceScore: 64, attendance: 77, avatar: null, address: '5, Business Tower, Rajarhat, Kolkata - 700156' },

  // --- QA (5) ---
  { id: 'emp_081', name: 'Sunita Tiwari', email: 'sunita.tiwari@amdox.com', phone: '+91-9876543290', department: 'Quality Assurance', role: 'Manager', designation: 'QA Director', status: 'Active', joiningDate: '2019-12-01', salary: 2200000, performanceScore: 91, attendance: 97, avatar: null, address: '33, Test Lab, Electronic City, Bangalore - 560100' },
  { id: 'emp_082', name: 'Ganesh Purohit', email: 'ganesh.purohit@amdox.com', phone: '+91-9876543291', department: 'Quality Assurance', role: 'Employee', designation: 'Senior QA Engineer', status: 'Active', joiningDate: '2020-08-01', salary: 1300000, performanceScore: 88, attendance: 94, avatar: null, address: '45, Quality Square, Aundh, Pune - 411007' },
  { id: 'emp_083', name: 'Rekha Vyas', email: 'rekha.vyas@amdox.com', phone: '+91-9876543292', department: 'Quality Assurance', role: 'Employee', designation: 'QA Engineer', status: 'Active', joiningDate: '2021-09-01', salary: 800000, performanceScore: 84, attendance: 91, avatar: null, address: '12, Test Automation Hub, Indore, MP - 452010' },
  { id: 'emp_084', name: 'Mohit Tanwar', email: 'mohit.tanwar@amdox.com', phone: '+91-9876543293', department: 'Quality Assurance', role: 'Employee', designation: 'QA Analyst', status: 'On Leave', joiningDate: '2022-04-15', salary: 700000, performanceScore: 79, attendance: 83, avatar: null, address: '67, Bug Free Zone, Jaipur, Rajasthan - 302001' },
  { id: 'emp_085', name: 'Pratik Rathore', email: 'pratik.rathore@amdox.com', phone: '+91-9876543294', department: 'Quality Assurance', role: 'Employee', designation: 'QA Associate', status: 'Probation', joiningDate: '2024-02-01', salary: 500000, performanceScore: 75, attendance: 86, avatar: null, address: '8, Testing Grounds, Lucknow, UP - 226001' },

  // --- IT (5) ---
  { id: 'emp_086', name: 'Amit Mishra', email: 'amit.mishra@amdox.com', phone: '+91-9876543295', department: 'Information Technology', role: 'Manager', designation: 'IT Director', status: 'Active', joiningDate: '2019-06-01', salary: 2500000, performanceScore: 92, attendance: 97, avatar: null, address: '29, Tech Park, Sector 21, Gurugram - 122016' },
  { id: 'emp_087', name: 'Sachin Dutta', email: 'sachin.dutta@amdox.com', phone: '+91-9876543296', department: 'Information Technology', role: 'Employee', designation: 'IT Infrastructure Manager', status: 'Active', joiningDate: '2020-03-01', salary: 1500000, performanceScore: 87, attendance: 94, avatar: null, address: '55, Server Room Road, Whitefield, Bangalore - 560066' },
  { id: 'emp_088', name: 'Harshit Goel', email: 'harshit.goel@amdox.com', phone: '+91-9876543297', department: 'Information Technology', role: 'Employee', designation: 'Network Administrator', status: 'Active', joiningDate: '2021-05-15', salary: 850000, performanceScore: 84, attendance: 92, avatar: null, address: '18, Connectivity Lane, Wakad, Pune - 411057' },
  { id: 'emp_089', name: 'Bhavna Chaudhary', email: 'bhavna.chaudhary@amdox.com', phone: '+91-9876543298', department: 'Information Technology', role: 'Employee', designation: 'System Administrator', status: 'Active', joiningDate: '2022-03-01', salary: 900000, performanceScore: 83, attendance: 91, avatar: null, address: '42, IT Corridor, Hinjewadi, Pune - 411057' },
  { id: 'emp_090', name: 'Shivam Malhotra', email: 'shivam.malhotra@amdox.com', phone: '+91-9876543299', department: 'Information Technology', role: 'Employee', designation: 'IT Support Engineer', status: 'Active', joiningDate: '2023-02-01', salary: 550000, performanceScore: 80, attendance: 89, avatar: null, address: '9, Helpdesk Avenue, Noida - 201301' },

  // --- Procurement (3) ---
  { id: 'emp_091', name: 'Geeta Pandey', email: 'geeta.pandey@amdox.com', phone: '+91-9876543300', department: 'Procurement', role: 'Manager', designation: 'Procurement Head', status: 'Active', joiningDate: '2020-01-01', salary: 1800000, performanceScore: 89, attendance: 96, avatar: null, address: '26, Supply Chain Road, Vashi, Navi Mumbai - 400703' },
  { id: 'emp_092', name: 'Hiren Shah', email: 'hiren.shah@amdox.com', phone: '+91-9876543301', department: 'Procurement', role: 'Employee', designation: 'Procurement Executive', status: 'Active', joiningDate: '2021-11-01', salary: 700000, performanceScore: 83, attendance: 91, avatar: null, address: '15, Vendor Plaza, BKC, Mumbai - 400051' },
  { id: 'emp_093', name: 'Chitra Yadav', email: 'chitra.yadav@amdox.com', phone: '+91-9876543302', department: 'Procurement', role: 'Employee', designation: 'Procurement Coordinator', status: 'Active', joiningDate: '2023-04-01', salary: 500000, performanceScore: 79, attendance: 89, avatar: null, address: '38, Sourcing Street, Thane, Maharashtra - 400604' },

  // --- Logistics (6) ---
  { id: 'emp_094', name: 'Manoj Choudhury', email: 'manoj.choudhury@amdox.com', phone: '+91-9876543303', department: 'Logistics', role: 'Manager', designation: 'Logistics Head', status: 'Active', joiningDate: '2019-08-15', salary: 2100000, performanceScore: 90, attendance: 96, avatar: null, address: '72, Warehouse Avenue, Nhava Sheva, Navi Mumbai - 400707' },
  { id: 'emp_095', name: 'Suresh Naidu', email: 'suresh.naidu@amdox.com', phone: '+91-9876543304', department: 'Logistics', role: 'Employee', designation: 'Logistics Manager', status: 'Active', joiningDate: '2020-10-01', salary: 1200000, performanceScore: 86, attendance: 93, avatar: null, address: '44, Transport Nagar, Visakhapatnam, AP - 530004' },
  { id: 'emp_096', name: 'Rani Dasgupta', email: 'rani.dasgupta@amdox.com', phone: '+91-9876543305', department: 'Logistics', role: 'Employee', designation: 'Supply Chain Executive', status: 'Active', joiningDate: '2021-08-15', salary: 700000, performanceScore: 83, attendance: 91, avatar: null, address: '19, Freight Colony, Howrah, West Bengal - 711101' },
  { id: 'emp_097', name: 'Sameer Thakur', email: 'sameer.thakur@amdox.com', phone: '+91-9876543306', department: 'Logistics', role: 'Employee', designation: 'Shipping Coordinator', status: 'On Leave', joiningDate: '2022-05-01', salary: 600000, performanceScore: 78, attendance: 82, avatar: null, address: '67, Port Road, Kochi, Kerala - 682015' },
  { id: 'emp_098', name: 'Kavita Nambiar', email: 'kavita.nambiar@amdox.com', phone: '+91-9876543307', department: 'Logistics', role: 'Employee', designation: 'Logistics Executive', status: 'Active', joiningDate: '2022-09-01', salary: 550000, performanceScore: 81, attendance: 90, avatar: null, address: '23, Cargo Street, Chennai Port, Chennai - 600001' },
  { id: 'emp_099', name: 'Rakesh Yadav', email: 'rakesh.yadav@amdox.com', phone: '+91-9876543308', department: 'Logistics', role: 'Employee', designation: 'Warehouse Associate', status: 'Terminated', joiningDate: '2020-04-01', salary: 350000, performanceScore: 61, attendance: 76, avatar: null, address: '5, Godown Lane, Patna, Bihar - 800001' },

  // --- Corporate Communications (2) ---
  { id: 'emp_100', name: 'Nisha Chauhan', email: 'nisha.chauhan@amdox.com', phone: '+91-9876543309', department: 'Corporate Communications', role: 'Manager', designation: 'Communications Head', status: 'Active', joiningDate: '2020-02-15', salary: 1800000, performanceScore: 90, attendance: 97, avatar: null, address: '88, Media House, Nariman Point, Mumbai - 400021' },
  { id: 'emp_101', name: 'Danish Khan', email: 'danish.khan@amdox.com', phone: '+91-9876543310', department: 'Corporate Communications', role: 'Employee', designation: 'PR Executive', status: 'Active', joiningDate: '2022-06-15', salary: 700000, performanceScore: 82, attendance: 91, avatar: null, address: '12, Press Club, Connaught Place, New Delhi - 110001' },

  // --- Compliance (2) ---
  { id: 'emp_102', name: 'Vikas Kapoor', email: 'vikas.kapoor@amdox.com', phone: '+91-9876543311', department: 'Compliance', role: 'Manager', designation: 'Compliance Head', status: 'Active', joiningDate: '2019-11-15', salary: 2000000, performanceScore: 93, attendance: 98, avatar: null, address: '34, Regulatory Tower, Bandra East, Mumbai - 400051' },
  { id: 'emp_103', name: 'Shweta Aggarwal', email: 'shweta.aggarwal@amdox.com', phone: '+91-9876543312', department: 'Compliance', role: 'Employee', designation: 'Compliance Analyst', status: 'Active', joiningDate: '2022-01-15', salary: 750000, performanceScore: 84, attendance: 93, avatar: null, address: '56, Audit Lane, Dwarka, New Delhi - 110075' },

  // --- Strategy (3) ---
  { id: 'emp_104', name: 'Rohit Thakur', email: 'rohit.thakur@amdox.com', phone: '+91-9876543313', department: 'Strategy', role: 'Manager', designation: 'Strategy Head', status: 'Active', joiningDate: '2019-05-15', salary: 2800000, performanceScore: 93, attendance: 97, avatar: null, address: '10, Boardroom Avenue, Lower Parel, Mumbai - 400013' },
  { id: 'emp_105', name: 'Mitali Sengupta', email: 'mitali.sengupta@amdox.com', phone: '+91-9876543314', department: 'Strategy', role: 'Employee', designation: 'Strategy Analyst', status: 'Active', joiningDate: '2022-10-01', salary: 950000, performanceScore: 85, attendance: 92, avatar: null, address: '25, Planning Street, Salt Lake, Kolkata - 700091' },

  // --- Corporate Affairs (2) ---
  { id: 'emp_106', name: 'Anjali Bhat', email: 'anjali.bhat@amdox.com', phone: '+91-9876543315', department: 'Corporate Affairs', role: 'Manager', designation: 'Corporate Affairs Head', status: 'Active', joiningDate: '2020-03-01', salary: 1600000, performanceScore: 88, attendance: 96, avatar: null, address: '41, Government Lane, Civil Lines, New Delhi - 110054' },
  { id: 'emp_107', name: 'Aisha Sheikh', email: 'aisha.sheikh@amdox.com', phone: '+91-9876543316', department: 'Corporate Affairs', role: 'Employee', designation: 'Corporate Affairs Executive', status: 'Active', joiningDate: '2023-01-02', salary: 600000, performanceScore: 80, attendance: 90, avatar: null, address: '7, Secretariat Road, Nagpur, Maharashtra - 440001' },

  // --- Training & Development (3) ---
  { id: 'emp_108', name: 'Karan Acharya', email: 'karan.acharya@amdox.com', phone: '+91-9876543317', department: 'Training & Development', role: 'Manager', designation: 'Training Head', status: 'Active', joiningDate: '2020-06-01', salary: 1700000, performanceScore: 89, attendance: 96, avatar: null, address: '22, Learning Centre, Koramangala, Bangalore - 560034' },
  { id: 'emp_109', name: 'Savita Roy', email: 'savita.roy@amdox.com', phone: '+91-9876543318', department: 'Training & Development', role: 'Employee', designation: 'Training Coordinator', status: 'Active', joiningDate: '2022-03-01', salary: 600000, performanceScore: 82, attendance: 92, avatar: null, address: '18, Skill Tower, Bhubaneswar, Odisha - 751001' },
  { id: 'emp_110', name: 'Uday Majumdar', email: 'uday.majumdar@amdox.com', phone: '+91-9876543319', department: 'Training & Development', role: 'Employee', designation: 'Technical Trainer', status: 'Probation', joiningDate: '2024-01-08', salary: 700000, performanceScore: 76, attendance: 86, avatar: null, address: '33, Education Hub, Guwahati, Assam - 781001' },
];

// ------------------------------------------------------------
// Inventory (50)
// ------------------------------------------------------------
const invItems = [
  { name: "Dell OptiPlex 7090 Desktop", category: "Electronics", description: "Intel i7, 16GB RAM, 512GB SSD", stock: 45, minStock: 10, price: 72000, unit: "unit", supplier: "TechWorld Distributors" },
  { name: "HP LaserJet Pro M404dn", category: "Electronics", description: "Monochrome laser printer, duplex", stock: 12, minStock: 5, price: 35000, unit: "unit", supplier: "OfficeMart Solutions" },
  { name: "Logitech MX Master 3S", category: "Electronics", description: "Wireless ergonomic mouse", stock: 80, minStock: 20, price: 8500, unit: "unit", supplier: "Global Supplies Inc." },
  { name: "Dell 27-inch 4K Monitor P2723QE", category: "Electronics", description: "IPS panel, USB-C hub", stock: 30, minStock: 10, price: 45000, unit: "unit", supplier: "TechWorld Distributors" },
  { name: "Microsoft Wireless Keyboard", category: "Electronics", description: "Full-size wireless keyboard", stock: 95, minStock: 25, price: 3200, unit: "unit", supplier: "OfficeMart Solutions" },
  { name: "Cisco IP Phone 8845", category: "Electronics", description: "VoIP desk phone", stock: 60, minStock: 15, price: 18000, unit: "unit", supplier: "Global Supplies Inc." },
  { name: "TP-Link WiFi 6 Access Point", category: "Electronics", description: "AX5400 dual-band", stock: 25, minStock: 8, price: 9500, unit: "unit", supplier: "NetConnect Systems" },
  { name: "Seagate 4TB External HDD", category: "Electronics", description: "USB 3.0 portable drive", stock: 40, minStock: 10, price: 8500, unit: "unit", supplier: "TechWorld Distributors" },
  { name: "APC UPS Back-UPS Pro 1500", category: "Electronics", description: "1500VA line-interactive UPS", stock: 18, minStock: 5, price: 22000, unit: "unit", supplier: "PowerGuard Systems" },
  { name: "Samsung 49-inch Ultra-wide Monitor", category: "Electronics", description: "DQHD curved display", stock: 5, minStock: 2, price: 125000, unit: "unit", supplier: "TechWorld Distributors" },
  { name: "Executive Office Chair", category: "Furniture", description: "Ergonomic mesh back with lumbar support", stock: 55, minStock: 15, price: 28000, unit: "unit", supplier: "FurniCraft Enterprises" },
  { name: "Standing Desk", category: "Furniture", description: "Electric height adjustable 140x70cm", stock: 22, minStock: 8, price: 42000, unit: "unit", supplier: "ErgoWorks India" },
  { name: "Meeting Room Table", category: "Furniture", description: "8-seater conference table", stock: 6, minStock: 2, price: 65000, unit: "unit", supplier: "FurniCraft Enterprises" },
  { name: "Office Visitor Chair", category: "Furniture", description: "Mid-back fabric chair", stock: 40, minStock: 12, price: 8500, unit: "unit", supplier: "ComfortSeating Co." },
  { name: "Storage Cabinet", category: "Furniture", description: "4-drawer steel locking cabinet", stock: 15, minStock: 5, price: 18000, unit: "unit", supplier: "Office World Supplies" },
  { name: "Reception Sofa Set", category: "Furniture", description: "3+2 seater leather sofa", stock: 3, minStock: 1, price: 95000, unit: "set", supplier: "FurniCraft Enterprises" },
  { name: "Cubicle Workstation", category: "Furniture", description: "150x150cm L-shaped desk with partition", stock: 100, minStock: 30, price: 32000, unit: "unit", supplier: "Office World Supplies" },
  { name: "Whiteboard Magnetic 6x4ft", category: "Office Supplies", description: "Aluminium frame, magnetic surface", stock: 28, minStock: 8, price: 4500, unit: "unit", supplier: "StationeryHub" },
  { name: "Paper A4 5000 sheets", category: "Office Supplies", description: "80gsm copier paper carton", stock: 200, minStock: 50, price: 2200, unit: "carton", supplier: "PaperMart India" },
  { name: "Stapler Heavy Duty", category: "Office Supplies", description: "Can staple up to 100 sheets", stock: 65, minStock: 20, price: 650, unit: "unit", supplier: "StationeryHub" },
  { name: "Ballpoint Pen Box of 50", category: "Office Supplies", description: "Blue ink, smooth writing", stock: 150, minStock: 40, price: 450, unit: "box", supplier: "StationeryHub" },
  { name: "File Folder Pack of 25", category: "Office Supplies", description: "Lever arch file, A4 size", stock: 85, minStock: 25, price: 1200, unit: "pack", supplier: "PaperMart India" },
  { name: "Sticky Notes 3x3 inch Pack", category: "Office Supplies", description: "Assorted colours, 100 sheets per pad", stock: 120, minStock: 30, price: 180, unit: "pack", supplier: "StationeryHub" },
  { name: "Paper Shredder", category: "Office Supplies", description: "Cross-cut, 12 sheet capacity", stock: 10, minStock: 3, price: 7500, unit: "unit", supplier: "OfficeMart Solutions" },
  { name: "Laminator Machine", category: "Office Supplies", description: "A3 hot laminator", stock: 7, minStock: 2, price: 3800, unit: "unit", supplier: "OfficeMart Solutions" },
  { name: "Microsoft 365 Business Premium", category: "Software", description: "1-year subscription per user", stock: 500, minStock: 100, price: 15000, unit: "license", supplier: "SoftwareOne India" },
  { name: "Adobe Creative Cloud All Apps", category: "Software", description: "Annual subscription per user", stock: 50, minStock: 10, price: 54000, unit: "license", supplier: "SoftwareOne India" },
  { name: "AutoCAD LT 2024", category: "Software", description: "Perpetual license", stock: 15, minStock: 5, price: 120000, unit: "license", supplier: "Digital Solutions Inc." },
  { name: "Slack Enterprise Grid", category: "Software", description: "Annual per-user license", stock: 300, minStock: 50, price: 9600, unit: "license", supplier: "SaaS Distributors" },
  { name: "Jira Software Data Center", category: "Software", description: "500-user license", stock: 2, minStock: 1, price: 450000, unit: "license", supplier: "Atlassian Partner Solutions" },
  { name: "Norton 360 Business", category: "Software", description: "Endpoint protection for 50 devices", stock: 25, minStock: 5, price: 28000, unit: "license", supplier: "CyberSafe Technologies" },
  { name: "QuickBooks Enterprise", category: "Software", description: "Accounting software 5 users", stock: 8, minStock: 2, price: 85000, unit: "license", supplier: "FinSoft Solutions" },
  { name: "Server Rack 42U", category: "Hardware", description: "Standard 19-inch server cabinet", stock: 4, minStock: 1, price: 85000, unit: "unit", supplier: "ServerTech India" },
  { name: "Intel Xeon Gold Processor", category: "Hardware", description: "16-core 2.4GHz", stock: 10, minStock: 3, price: 180000, unit: "unit", supplier: "TechWorld Distributors" },
  { name: "Samsung 1TB NVMe SSD", category: "Hardware", description: "M.2 PCIe Gen4", stock: 35, minStock: 10, price: 12500, unit: "unit", supplier: "TechWorld Distributors" },
  { name: "Cisco Catalyst 9200 Switch", category: "Hardware", description: "48-port gigabit managed switch", stock: 6, minStock: 2, price: 95000, unit: "unit", supplier: "NetConnect Systems" },
  { name: "Firewall Appliance", category: "Hardware", description: "Next-gen firewall 1U rackmount", stock: 4, minStock: 1, price: 160000, unit: "unit", supplier: "CyberSafe Technologies" },
  { name: "CAT6 Ethernet Cable 305m", category: "Hardware", description: "UTP pure copper 305m box", stock: 12, minStock: 4, price: 8500, unit: "box", supplier: "NetConnect Systems" },
  { name: "GPU NVIDIA RTX 4090", category: "Hardware", description: "24GB GDDR6X for AI workloads", stock: 3, minStock: 1, price: 165000, unit: "unit", supplier: "TechWorld Distributors" },
  { name: "Epson EcoTank L15150", category: "Electronics", description: "A3+ Wi-Fi Duplex printer", stock: 8, minStock: 3, price: 55000, unit: "unit", supplier: "OfficeMart Solutions" },
  { name: "Office Desk Accessory Kit", category: "Office Supplies", description: "Pen stand coaster desk mat", stock: 60, minStock: 20, price: 1200, unit: "kit", supplier: "StationeryHub" },
  { name: "Label Maker Machine", category: "Office Supplies", description: "Brother P-Touch USB connected", stock: 9, minStock: 3, price: 6500, unit: "unit", supplier: "OfficeMart Solutions" },
  { name: "Biometric Access Scanner", category: "Equipment", description: "Fingerprint plus RFID access control", stock: 6, minStock: 2, price: 28000, unit: "unit", supplier: "SecureAccess Systems" },
  { name: "CCTV Camera 4MP", category: "Equipment", description: "IP dome camera with night vision", stock: 20, minStock: 5, price: 8500, unit: "unit", supplier: "SecureAccess Systems" },
  { name: "NVR Recorder 16-channel", category: "Equipment", description: "Network video recorder 4K support", stock: 4, minStock: 1, price: 45000, unit: "unit", supplier: "SecureAccess Systems" },
  { name: "Portable Projector", category: "Equipment", description: "Full HD 3000 lumens", stock: 5, minStock: 2, price: 52000, unit: "unit", supplier: "Global Supplies Inc." },
  { name: "Video Conferencing Camera", category: "Equipment", description: "4K 120 degree wide angle", stock: 12, minStock: 4, price: 32000, unit: "unit", supplier: "Global Supplies Inc." },
  { name: "Air Purifier", category: "Equipment", description: "HEPA filter 600 sqft coverage", stock: 15, minStock: 5, price: 22000, unit: "unit", supplier: "CleanAir Systems" },
  { name: "Water Purifier", category: "Consumables", description: "RO+UV 15L capacity", stock: 8, minStock: 2, price: 18000, unit: "unit", supplier: "AquaPure India" },
  { name: "Coffee Vending Machine", category: "Consumables", description: "Bean-to-cup 30 cups capacity", stock: 3, minStock: 1, price: 85000, unit: "unit", supplier: "BevTech Solutions" },
];

export const inventory = invItems.map((item, index) => ({
  id: "inv_" + String(index + 1).padStart(3, "0"),
  ...item,
  status: item.stock <= item.minStock * 1.5 ? "Low Stock" : item.stock <= item.minStock * 3 ? "Medium" : "In Stock",
  lastRestocked: "2025-0" + (Math.floor(Math.random() * 9) + 1) + "-" + String(Math.floor(Math.random() * 28) + 1).padStart(2, "0"),
}));

// ------------------------------------------------------------
// Projects (30)
// ------------------------------------------------------------
export const projects = [
  { id: "proj_001", name: "ERP Next-Gen Platform", description: "Complete overhaul of the ERP platform with modern microservices architecture", department: "Engineering", status: "Active", priority: "High", startDate: "2024-01-15", endDate: "2025-06-30", budget: 45000000, spent: 28500000, team: ["emp_005","emp_006","emp_007","emp_008","emp_009","emp_010","emp_011","emp_012","emp_013"], milestones: [{ title: "Architecture Design", status: "Completed", dueDate: "2024-03-01" }, { title: "Core Module Development", status: "Completed", dueDate: "2024-08-01" }, { title: "Integration Testing", status: "In Progress", dueDate: "2025-02-01" }, { title: "UAT and Deployment", status: "Pending", dueDate: "2025-06-01" }], progress: 65 },
  { id: "proj_002", name: "AI-Powered Analytics Dashboard", description: "Building ML-driven business intelligence dashboards for real-time decision making", department: "Research & Development", status: "Active", priority: "High", startDate: "2024-03-01", endDate: "2025-04-30", budget: 28000000, spent: 16000000, team: ["emp_070","emp_071","emp_072","emp_073","emp_074","emp_076"], milestones: [{ title: "Data Pipeline Setup", status: "Completed", dueDate: "2024-05-01" }, { title: "ML Model Training", status: "Completed", dueDate: "2024-10-01" }, { title: "Dashboard UI Development", status: "In Progress", dueDate: "2025-01-01" }, { title: "Production Deployment", status: "Pending", dueDate: "2025-04-01" }], progress: 58 },
  { id: "proj_003", name: "Mobile ERP App", description: "Cross-platform mobile application for ERP on-the-go access", department: "Engineering", status: "Active", priority: "High", startDate: "2024-06-01", endDate: "2025-08-31", budget: 25000000, spent: 11000000, team: ["emp_006","emp_010","emp_011","emp_015"], milestones: [{ title: "UI/UX Prototyping", status: "Completed", dueDate: "2024-08-01" }, { title: "API Integration", status: "In Progress", dueDate: "2025-02-01" }, { title: "Beta Release", status: "Pending", dueDate: "2025-05-01" }, { title: "App Store Launch", status: "Pending", dueDate: "2025-08-01" }], progress: 42 },
  { id: "proj_004", name: "Employee Wellness Program", description: "Holistic wellness initiative including mental health, fitness, and work-life balance", department: "Human Resources", status: "Active", priority: "Medium", startDate: "2024-04-01", endDate: "2025-01-31", budget: 5000000, spent: 3200000, team: ["emp_034","emp_035","emp_036","emp_037"], milestones: [{ title: "Program Design", status: "Completed", dueDate: "2024-06-01" }, { title: "Vendor Selection", status: "Completed", dueDate: "2024-08-01" }, { title: "Phase 1 Rollout", status: "In Progress", dueDate: "2024-12-01" }, { title: "Feedback and Iteration", status: "Pending", dueDate: "2025-01-01" }], progress: 72 },
  { id: "proj_005", name: "Brand Identity Refresh", description: "Modernising the brand identity across all digital and physical touchpoints", department: "Marketing", status: "Completed", priority: "Medium", startDate: "2024-02-01", endDate: "2024-10-31", budget: 8000000, spent: 7600000, team: ["emp_017","emp_018","emp_020","emp_053","emp_054","emp_055"], milestones: [{ title: "Brand Audit", status: "Completed", dueDate: "2024-03-15" }, { title: "Visual Identity Design", status: "Completed", dueDate: "2024-06-01" }, { title: "Website Redesign", status: "Completed", dueDate: "2024-09-01" }, { title: "Full Rollout", status: "Completed", dueDate: "2024-10-31" }], progress: 100 },
  { id: "proj_006", name: "ISO 27001 Certification", description: "Achieving ISO 27001:2022 certification for information security management", department: "Compliance", status: "Active", priority: "High", startDate: "2024-05-01", endDate: "2025-03-31", budget: 12000000, spent: 7200000, team: ["emp_102","emp_103","emp_058","emp_059","emp_086"], milestones: [{ title: "Gap Analysis", status: "Completed", dueDate: "2024-07-01" }, { title: "Policy Implementation", status: "Completed", dueDate: "2024-11-01" }, { title: "Internal Audit", status: "In Progress", dueDate: "2025-01-01" }, { title: "Certification Audit", status: "Pending", dueDate: "2025-03-01" }], progress: 55 },
  { id: "proj_007", name: "Sales CRM Implementation", description: "Deploying and customising Salesforce for the sales team", department: "Sales", status: "Active", priority: "High", startDate: "2024-07-01", endDate: "2025-02-28", budget: 18000000, spent: 9500000, team: ["emp_024","emp_025","emp_026","emp_027","emp_030","emp_086"], milestones: [{ title: "Requirements Gathering", status: "Completed", dueDate: "2024-08-15" }, { title: "System Configuration", status: "Completed", dueDate: "2024-11-01" }, { title: "Data Migration", status: "In Progress", dueDate: "2025-01-01" }, { title: "Go-Live", status: "Pending", dueDate: "2025-02-28" }], progress: 48 },
  { id: "proj_008", name: "Warehouse Automation", description: "Automating warehouse operations with IoT and robotics", department: "Logistics", status: "Planning", priority: "Medium", startDate: "2025-01-01", endDate: "2025-09-30", budget: 35000000, spent: 1500000, team: ["emp_094","emp_095","emp_096","emp_098","emp_045","emp_046"], milestones: [{ title: "Feasibility Study", status: "Completed", dueDate: "2024-12-15" }, { title: "Vendor Selection", status: "Pending", dueDate: "2025-03-01" }, { title: "Pilot Implementation", status: "Pending", dueDate: "2025-06-01" }, { title: "Full Rollout", status: "Pending", dueDate: "2025-09-01" }], progress: 5 },
  { id: "proj_009", name: "Financial Process Automation", description: "Automating accounts payable, receivable, and reconciliation workflows", department: "Finance", status: "Active", priority: "High", startDate: "2024-06-15", endDate: "2025-03-31", budget: 15000000, spent: 8200000, team: ["emp_039","emp_040","emp_042","emp_043"], milestones: [{ title: "Process Mapping", status: "Completed", dueDate: "2024-08-01" }, { title: "Tool Selection", status: "Completed", dueDate: "2024-10-01" }, { title: "Development and Testing", status: "In Progress", dueDate: "2025-01-15" }, { title: "Deployment", status: "Pending", dueDate: "2025-03-01" }], progress: 52 },
  { id: "proj_010", name: "Cloud Migration Initiative", description: "Migrating on-premise infrastructure to AWS cloud", department: "Information Technology", status: "Active", priority: "High", startDate: "2024-04-01", endDate: "2025-04-30", budget: 40000000, spent: 22000000, team: ["emp_086","emp_087","emp_088","emp_089","emp_012","emp_002"], milestones: [{ title: "Assessment and Planning", status: "Completed", dueDate: "2024-06-01" }, { title: "Phase 1 Migration", status: "Completed", dueDate: "2024-10-01" }, { title: "Phase 2 Migration", status: "In Progress", dueDate: "2025-02-01" }, { title: "Optimisation and Sign-off", status: "Pending", dueDate: "2025-04-01" }], progress: 60 },
  { id: "proj_011", name: "Customer Portal Development", description: "Self-service portal for customers to track orders, invoices, and support tickets", department: "Customer Support", status: "Active", priority: "Medium", startDate: "2024-08-01", endDate: "2025-05-31", budget: 12000000, spent: 4500000, team: ["emp_061","emp_062","emp_067","emp_008","emp_009"], milestones: [{ title: "Requirement Analysis", status: "Completed", dueDate: "2024-09-15" }, { title: "UI/UX Design", status: "In Progress", dueDate: "2024-12-01" }, { title: "Development", status: "Pending", dueDate: "2025-03-01" }, { title: "Testing and Launch", status: "Pending", dueDate: "2025-05-01" }], progress: 30 },
  { id: "proj_012", name: "Supplier Onboarding Portal", description: "Digital platform for supplier registration and document management", department: "Procurement", status: "Completed", priority: "Medium", startDate: "2024-01-01", endDate: "2024-09-30", budget: 6000000, spent: 5500000, team: ["emp_091","emp_092","emp_093","emp_011"], milestones: [{ title: "Design Phase", status: "Completed", dueDate: "2024-03-01" }, { title: "Development", status: "Completed", dueDate: "2024-06-01" }, { title: "Testing", status: "Completed", dueDate: "2024-08-01" }, { title: "Go-Live", status: "Completed", dueDate: "2024-09-30" }], progress: 100 },
  { id: "proj_013", name: "Product Design System", description: "Creating a unified design system for all product interfaces", department: "Product Design", status: "Completed", priority: "Low", startDate: "2024-03-15", endDate: "2024-11-30", budget: 5000000, spent: 4800000, team: ["emp_053","emp_054","emp_055","emp_057","emp_010"], milestones: [{ title: "Audit and Research", status: "Completed", dueDate: "2024-05-01" }, { title: "Component Library", status: "Completed", dueDate: "2024-08-01" }, { title: "Documentation", status: "Completed", dueDate: "2024-10-01" }, { title: "Adoption and Training", status: "Completed", dueDate: "2024-11-30" }], progress: 100 },
  { id: "proj_014", name: "Data Privacy Compliance", description: "Ensuring GDPR and DPDP Act compliance across all data systems", department: "Legal", status: "Active", priority: "High", startDate: "2024-02-01", endDate: "2025-06-30", budget: 15000000, spent: 8500000, team: ["emp_058","emp_059","emp_060","emp_102","emp_103"], milestones: [{ title: "Data Audit", status: "Completed", dueDate: "2024-05-01" }, { title: "Policy Creation", status: "Completed", dueDate: "2024-09-01" }, { title: "System Modifications", status: "In Progress", dueDate: "2025-03-01" }, { title: "Final Audit", status: "Pending", dueDate: "2025-06-01" }], progress: 48 },
  { id: "proj_015", name: "Leadership Training Program", description: "Comprehensive leadership development program for mid-level managers", department: "Training & Development", status: "Active", priority: "Medium", startDate: "2024-09-01", endDate: "2025-04-30", budget: 4000000, spent: 1800000, team: ["emp_108","emp_109","emp_110","emp_034","emp_035"], milestones: [{ title: "Curriculum Design", status: "Completed", dueDate: "2024-10-15" }, { title: "Batch 1 Launch", status: "Completed", dueDate: "2024-12-01" }, { title: "Batch 2 Launch", status: "In Progress", dueDate: "2025-02-01" }, { title: "Graduation and Feedback", status: "Pending", dueDate: "2025-04-01" }], progress: 40 },
  { id: "proj_016", name: "Market Expansion Strategy", description: "Strategic plan for entering Tier-2 and Tier-3 city markets", department: "Business Development", status: "Active", priority: "High", startDate: "2024-05-01", endDate: "2025-03-31", budget: 20000000, spent: 11000000, team: ["emp_077","emp_078","emp_079","emp_104","emp_017","emp_024"], milestones: [{ title: "Market Research", status: "Completed", dueDate: "2024-07-01" }, { title: "Pilot City Selection", status: "Completed", dueDate: "2024-10-01" }, { title: "Pilot Launch", status: "In Progress", dueDate: "2025-01-01" }, { title: "Scale Strategy", status: "Pending", dueDate: "2025-03-01" }], progress: 55 },
  { id: "proj_017", name: "QA Automation Framework", description: "Building an automated testing framework for all enterprise applications", department: "Quality Assurance", status: "Active", priority: "Medium", startDate: "2024-06-01", endDate: "2025-02-28", budget: 8000000, spent: 4200000, team: ["emp_081","emp_082","emp_083","emp_084","emp_007"], milestones: [{ title: "Tool Selection and POC", status: "Completed", dueDate: "2024-08-01" }, { title: "Framework Development", status: "Completed", dueDate: "2024-11-01" }, { title: "Test Script Creation", status: "In Progress", dueDate: "2025-01-01" }, { title: "CI/CD Integration", status: "Pending", dueDate: "2025-02-01" }], progress: 45 },
  { id: "proj_018", name: "Corporate Social Responsibility", description: "Implementing CSR initiatives focused on education and sustainability", department: "Corporate Affairs", status: "On Hold", priority: "Low", startDate: "2024-04-01", endDate: "2025-06-30", budget: 10000000, spent: 3000000, team: ["emp_106","emp_107","emp_100","emp_101"], milestones: [{ title: "NGO Selection", status: "Completed", dueDate: "2024-06-01" }, { title: "Program Design", status: "Completed", dueDate: "2024-09-01" }, { title: "Implementation Phase 1", status: "On Hold", dueDate: "2025-01-01" }, { title: "Impact Assessment", status: "Pending", dueDate: "2025-06-01" }], progress: 25 },
  { id: "proj_019", name: "Internal Communications Hub", description: "Centralised intranet portal for company news, policies, and collaboration", department: "Corporate Communications", status: "Planning", priority: "Low", startDate: "2025-01-01", endDate: "2025-06-30", budget: 3500000, spent: 500000, team: ["emp_100","emp_101","emp_034","emp_010"], milestones: [{ title: "Needs Assessment", status: "Completed", dueDate: "2024-12-15" }, { title: "Platform Selection", status: "Pending", dueDate: "2025-02-01" }, { title: "Content Creation", status: "Pending", dueDate: "2025-04-01" }, { title: "Launch", status: "Pending", dueDate: "2025-06-01" }], progress: 10 },
  { id: "proj_020", name: "API Gateway Modernisation", description: "Replacing legacy API gateway with Kong-based solution", department: "Engineering", status: "Active", priority: "Medium", startDate: "2024-09-01", endDate: "2025-03-31", budget: 12000000, spent: 5500000, team: ["emp_005","emp_012","emp_011","emp_013"], milestones: [{ title: "Architecture Planning", status: "Completed", dueDate: "2024-10-15" }, { title: "Gateway Deployment", status: "In Progress", dueDate: "2025-01-01" }, { title: "API Migration", status: "Pending", dueDate: "2025-02-15" }, { title: "Monitoring and Go-Live", status: "Pending", dueDate: "2025-03-01" }], progress: 38 },
  { id: "proj_021", name: "Employee Referral Platform", description: "Gamified employee referral system with rewards and tracking", department: "Human Resources", status: "Completed", priority: "Low", startDate: "2024-05-01", endDate: "2024-12-31", budget: 2500000, spent: 2300000, team: ["emp_034","emp_037","emp_038","emp_010"], milestones: [{ title: "Concept Design", status: "Completed", dueDate: "2024-06-15" }, { title: "Platform Development", status: "Completed", dueDate: "2024-09-01" }, { title: "Internal Testing", status: "Completed", dueDate: "2024-11-01" }, { title: "Company-wide Launch", status: "Completed", dueDate: "2024-12-31" }], progress: 100 },
  { id: "proj_022", name: "Expense Management System", description: "Streamlining expense reporting and approval workflows", department: "Finance", status: "Completed", priority: "Medium", startDate: "2024-02-15", endDate: "2024-10-31", budget: 7000000, spent: 6500000, team: ["emp_039","emp_041","emp_043","emp_044","emp_006"], milestones: [{ title: "Requirements", status: "Completed", dueDate: "2024-04-01" }, { title: "Development", status: "Completed", dueDate: "2024-07-01" }, { title: "UAT", status: "Completed", dueDate: "2024-09-01" }, { title: "Go-Live", status: "Completed", dueDate: "2024-10-31" }], progress: 100 },
  { id: "proj_023", name: "IT Asset Management System", description: "End-to-end IT asset tracking from procurement to disposal", department: "Information Technology", status: "Active", priority: "Medium", startDate: "2024-10-01", endDate: "2025-04-30", budget: 6000000, spent: 2200000, team: ["emp_086","emp_090","emp_089","emp_091"], milestones: [{ title: "Asset Audit", status: "Completed", dueDate: "2024-11-15" }, { title: "Software Setup", status: "In Progress", dueDate: "2025-01-15" }, { title: "Data Migration", status: "Pending", dueDate: "2025-03-01" }, { title: "Go-Live", status: "Pending", dueDate: "2025-04-01" }], progress: 35 },
  { id: "proj_024", name: "E-commerce Platform Integration", description: "Integrating the ERP with major e-commerce platforms for order sync", department: "Operations", status: "Active", priority: "High", startDate: "2024-06-01", endDate: "2025-03-31", budget: 18000000, spent: 9500000, team: ["emp_045","emp_046","emp_047","emp_048","emp_007","emp_011"], milestones: [{ title: "Platform Assessment", status: "Completed", dueDate: "2024-08-01" }, { title: "API Integration", status: "Completed", dueDate: "2024-11-01" }, { title: "Order Sync Testing", status: "In Progress", dueDate: "2025-01-15" }, { title: "Full Integration", status: "Pending", dueDate: "2025-03-01" }], progress: 50 },
  { id: "proj_025", name: "Sustainable Packaging Initiative", description: "Transitioning to 100% recyclable and eco-friendly packaging materials", department: "Operations", status: "Planning", priority: "Low", startDate: "2025-02-01", endDate: "2025-08-31", budget: 5000000, spent: 300000, team: ["emp_045","emp_046","emp_096","emp_098","emp_100"], milestones: [{ title: "Material Research", status: "Pending", dueDate: "2025-03-15" }, { title: "Supplier Vetting", status: "Pending", dueDate: "2025-05-01" }, { title: "Pilot Run", status: "Pending", dueDate: "2025-07-01" }, { title: "Full Rollout", status: "Pending", dueDate: "2025-08-01" }], progress: 2 },
  { id: "proj_026", name: "Data Lake Infrastructure", description: "Building a centralised data lake for analytics and reporting", department: "Engineering", status: "Active", priority: "Medium", startDate: "2024-08-01", endDate: "2025-05-31", budget: 22000000, spent: 10000000, team: ["emp_005","emp_012","emp_072","emp_074","emp_070","emp_013"], milestones: [{ title: "Architecture Design", status: "Completed", dueDate: "2024-10-01" }, { title: "Data Ingestion Pipeline", status: "In Progress", dueDate: "2025-01-01" }, { title: "Data Governance", status: "Pending", dueDate: "2025-03-01" }, { title: "Analytics Enablement", status: "Pending", dueDate: "2025-05-01" }], progress: 42 },
  { id: "proj_027", name: "Security Operations Center", description: "Establishing a 24x7 SOC for threat monitoring and incident response", department: "Information Technology", status: "Planning", priority: "High", startDate: "2025-01-01", endDate: "2025-07-31", budget: 28000000, spent: 2000000, team: ["emp_086","emp_087","emp_102","emp_103","emp_002"], milestones: [{ title: "SOC Design", status: "Completed", dueDate: "2024-12-15" }, { title: "Tool Procurement", status: "Pending", dueDate: "2025-03-01" }, { title: "Team Hiring and Training", status: "Pending", dueDate: "2025-05-01" }, { title: "Operational Launch", status: "Pending", dueDate: "2025-07-01" }], progress: 8 },
  { id: "proj_028", name: "Customer Feedback System", description: "Automated NPS and CSAT survey platform with real-time analytics", department: "Customer Support", status: "Completed", priority: "Low", startDate: "2024-04-01", endDate: "2024-11-30", budget: 3500000, spent: 3200000, team: ["emp_061","emp_062","emp_063","emp_064","emp_011"], milestones: [{ title: "Survey Design", status: "Completed", dueDate: "2024-05-15" }, { title: "Platform Configuration", status: "Completed", dueDate: "2024-08-01" }, { title: "Integration with CRM", status: "Completed", dueDate: "2024-10-01" }, { title: "Dashboard Launch", status: "Completed", dueDate: "2024-11-30" }], progress: 100 },
  { id: "proj_029", name: "Green Office Initiative", description: "Reducing carbon footprint through energy-efficient office upgrades", department: "Corporate Affairs", status: "On Hold", priority: "Low", startDate: "2024-07-01", endDate: "2025-01-31", budget: 4500000, spent: 2000000, team: ["emp_106","emp_107","emp_100","emp_045"], milestones: [{ title: "Energy Audit", status: "Completed", dueDate: "2024-09-01" }, { title: "Vendor Selection", status: "Completed", dueDate: "2024-11-01" }, { title: "Installation Phase", status: "On Hold", dueDate: "2025-01-01" }, { title: "Verification", status: "Pending", dueDate: "2025-01-31" }], progress: 35 },
  { id: "proj_030", name: "Strategic Partnership Program", description: "Developing a structured partnership framework with system integrators", department: "Business Development", status: "Active", priority: "Medium", startDate: "2024-09-15", endDate: "2025-04-30", budget: 10000000, spent: 4500000, team: ["emp_077","emp_078","emp_079","emp_104","emp_024"], milestones: [{ title: "Partner Tier Definition", status: "Completed", dueDate: "2024-11-01" }, { title: "Partner Portal Dev", status: "In Progress", dueDate: "2025-01-15" }, { title: "Launch Partners Onboard", status: "Pending", dueDate: "2025-03-01" }, { title: "Program Marketing", status: "Pending", dueDate: "2025-04-01" }], progress: 38 },
];

// ------------------------------------------------------------
// Tasks (200)
// ------------------------------------------------------------
const taskTemplates = [
  "Set up CI/CD pipeline for", "Write unit tests for", "Refactor authentication module in",
  "Update API documentation for", "Fix critical bug in", "Design landing page for",
  "Conduct performance testing on", "Create data migration script for", "Implement notification service for",
  "Review pull requests for", "Update dependencies in", "Configure monitoring alerts for",
  "Write integration tests for", "Optimise database queries in", "Create user onboarding flow for",
  "Implement search functionality for", "Set up automated backups for", "Design email templates for",
  "Create admin dashboard for", "Configure SSL certificates for", "Write E2E tests for",
  "Implement caching layer for", "Create reporting module for", "Set up load balancer for",
  "Implement export feature for", "Design role-based access for", "Create API rate limiting for",
  "Implement dark mode for", "Set up error tracking for", "Optimise image assets for",
  "Create data validation for", "Implement file upload for", "Design notification preferences for",
  "Create audit logging for", "Set up feature flags for", "Implement password reset flow for",
  "Create help documentation for", "Set up A/B testing for", "Implement WebSocket integration for",
  "Create backup strategy for", "Design system components for", "Set up code quality tools for",
  "Implement data archiving for", "Create REST API endpoints for", "Set up dev environment for",
  "Implement OAuth integration for", "Create test data generators for", "Set up log aggregation for",
  "Implement payment gateway for", "Create onboarding checklist for",
];

const taskStatuses = ["Todo", "In Progress", "Review", "Done"];
const taskPriorities = ["Low", "Medium", "High", "Critical"];

const activeEmpIds = employees.filter(function(e) { return e.status !== "Terminated"; }).map(function(e) { return e.id; });

function randInt(max) { return Math.floor(Math.random() * max); }

function randomDateStr(start, end) {
  var s = new Date(start).getTime();
  var e = new Date(end || "2025-06-01").getTime();
  if (s >= e) e = s + 86400000 * 30;
  return new Date(s + Math.random() * (e - s)).toISOString().split("T")[0];
}

export const tasks = (function() {
  var result = [];
  for (var i = 1; i <= 200; i++) {
    var template = taskTemplates[randInt(taskTemplates.length)];
    var proj = projects[randInt(projects.length)];
    var title = template + " " + proj.name;
    var assignedTo = activeEmpIds[randInt(activeEmpIds.length)];
    var statusRoll = Math.random();
    var status = statusRoll < 0.25 ? "Todo" : statusRoll < 0.55 ? "In Progress" : statusRoll < 0.75 ? "Review" : "Done";
    var priorityRoll = Math.random();
    var priority = priorityRoll < 0.15 ? "Critical" : priorityRoll < 0.45 ? "High" : priorityRoll < 0.80 ? "Medium" : "Low";
    var createdAt = randomDateStr(proj.startDate, proj.endDate);
    var dueDate = new Date(new Date(createdAt).getTime() + (15 + Math.random() * 60) * 86400000).toISOString().split("T")[0];
    var completedAt = status === "Done" ? randomDateStr(createdAt, dueDate) : null;
    var desc = "Complete the " + title.toLowerCase() + " task to ensure it meets project requirements and quality standards.";
    var idStr = i < 10 ? "00" + i : i < 100 ? "0" + i : "" + i;
    result.push({ id: "task_" + idStr, title: title, description: desc, project: proj.id, assignedTo: assignedTo, status: status, priority: priority, dueDate: dueDate, createdAt: createdAt, completedAt: completedAt });
  }
  return result;
})();

// ------------------------------------------------------------
// Activity Logs (200)
// ------------------------------------------------------------
var activityActions = ["created","updated","deleted","approved","rejected","submitted","reviewed","assigned","completed","commented","uploaded","downloaded","archived","restored","modified","generated","exported","imported","processed","cancelled"];
var activityModules = ["Projects","Tasks","Inventory","HR","Finance","Sales","CRM","Reports","Settings","Notifications"];
var activityTemplates = [
  "New {module} record was {action}",
  "{user} {action} a {module} entry",
  "{module} report was {action} for review",
  "Inventory item was {action} from warehouse",
  "Employee record was {action} in the system",
  "Budget was {action} for department",
  "Invoice was {action} in accounting module",
  "Project milestone was {action}",
  "Vendor document was {action}",
  "System config was {action} by {user}",
  "Task was {action} in project",
  "{module} approval was {action}",
];

export const activityLogs = (function() {
  var result = [];
  for (var j = 1; j <= 200; j++) {
    var emp = employees[randInt(employees.length)];
    var act = activityActions[randInt(activityActions.length)];
    var mod = activityModules[randInt(activityModules.length)];
    var proj = projects[randInt(projects.length)];
    var daysAgo = Math.floor(Math.random() * 90);
    var ts = new Date(Date.now() - daysAgo * 86400000 - Math.random() * 86400000).toISOString();
    var templ = activityTemplates[randInt(activityTemplates.length)];
    var desc = templ.replace("{module}", mod).replace("{action}", act + (act.charAt(act.length-1) === "d" ? "" : "d")).replace("{project}", proj.name).replace("{user}", emp.name);
    var idStr2 = j < 10 ? "00" + j : j < 100 ? "0" + j : "" + j;
    result.push({ id: "act_" + idStr2, user: emp.id, action: act, module: mod, description: desc, timestamp: ts });
  }
  return result;
})();

// ------------------------------------------------------------
// Recent Activities (20)
// ------------------------------------------------------------
export const recentActivities = activityLogs.slice().sort(function(a,b) { return new Date(b.timestamp) - new Date(a.timestamp); }).slice(0, 20);

// ------------------------------------------------------------
// Notifications (25)
// ------------------------------------------------------------
export const notifications = [
  { id: "notif_001", title: "New Employee Onboarded", message: "Rashmi Patil has joined Customer Support as Support Executive.", type: "info", read: false, timestamp: "2025-05-28T09:15:00Z", category: "hr" },
  { id: "notif_002", title: "Q2 Budget Review", message: "Finance department Q2 budget review is scheduled for next week.", type: "warning", read: false, timestamp: "2025-05-27T14:30:00Z", category: "finance" },
  { id: "notif_003", title: "Project Deadline Approaching", message: "ERP Next-Gen Platform milestone due in 3 days.", type: "warning", read: true, timestamp: "2025-05-26T11:00:00Z", category: "project" },
  { id: "notif_004", title: "Low Stock Alert", message: "Server Rack 42U is below minimum stock level.", type: "error", read: false, timestamp: "2025-05-28T08:45:00Z", category: "inventory" },
  { id: "notif_005", title: "Leave Request Approved", message: "Siddharth Chopra annual leave request has been approved.", type: "success", read: true, timestamp: "2025-05-25T16:20:00Z", category: "hr" },
  { id: "notif_006", title: "System Update Available", message: "ERP v3.2.1 is ready for deployment. Review release notes.", type: "info", read: false, timestamp: "2025-05-28T06:00:00Z", category: "system" },
  { id: "notif_007", title: "Invoice Due", message: "Invoice INV-2025-0421 for TechWorld Distributors is due tomorrow.", type: "warning", read: false, timestamp: "2025-05-27T09:00:00Z", category: "finance" },
  { id: "notif_008", title: "New Feature Request", message: "Sales team has requested a real-time quote generation feature.", type: "info", read: true, timestamp: "2025-05-25T13:45:00Z", category: "project" },
  { id: "notif_009", title: "Security Patch Required", message: "Critical security patch available for firewall appliance.", type: "error", read: false, timestamp: "2025-05-28T07:30:00Z", category: "system" },
  { id: "notif_010", title: "Quarterly Report Ready", message: "Q1 2025 quarterly financial report is now available.", type: "success", read: true, timestamp: "2025-05-24T10:00:00Z", category: "finance" },
  { id: "notif_011", title: "Employee Milestone", message: "Aarav Sharma completed 5 years at Amdox!", type: "info", read: false, timestamp: "2025-05-28T12:00:00Z", category: "hr" },
  { id: "notif_012", title: "Maintenance Scheduled", message: "ERP downtime scheduled June 2, 2:00-4:00 AM for server maintenance.", type: "warning", read: false, timestamp: "2025-05-27T10:15:00Z", category: "system" },
  { id: "notif_013", title: "Task Completed", message: "CI/CD pipeline setup for AI Analytics Dashboard completed.", type: "success", read: true, timestamp: "2025-05-26T15:30:00Z", category: "project" },
  { id: "notif_014", title: "New Vendor Registration", message: "EcoPack Solutions has registered as a new vendor.", type: "info", read: false, timestamp: "2025-05-26T08:00:00Z", category: "inventory" },
  { id: "notif_015", title: "Budget Exceeded Warning", message: "Marketing department has used 85% of Q2 budget.", type: "warning", read: true, timestamp: "2025-05-25T11:20:00Z", category: "finance" },
  { id: "notif_016", title: "Certificate Expiry Notice", message: "SSL certificate for erp.amdox.com expires in 15 days.", type: "error", read: false, timestamp: "2025-05-27T16:00:00Z", category: "system" },
  { id: "notif_017", title: "Training Program Enrollment", message: "12 employees enrolled in Leadership Training Batch 2.", type: "success", read: true, timestamp: "2025-05-24T09:30:00Z", category: "hr" },
  { id: "notif_018", title: "Inventory Reorder Required", message: "Multiple office supply items need reordering.", type: "warning", read: false, timestamp: "2025-05-28T10:30:00Z", category: "inventory" },
  { id: "notif_019", title: "Tax Filing Reminder", message: "GST filing deadline for May is in 5 days.", type: "warning", read: false, timestamp: "2025-05-28T05:00:00Z", category: "finance" },
  { id: "notif_020", title: "Project Status Update", message: "Cloud Migration Initiative moved to 60% progress.", type: "info", read: true, timestamp: "2025-05-27T08:45:00Z", category: "project" },
  { id: "notif_021", title: "Welcome New Team Member", message: "Pratik Rathore joins QA team as QA Associate.", type: "info", read: false, timestamp: "2025-05-29T09:00:00Z", category: "hr" },
  { id: "notif_022", title: "Server Capacity Alert", message: "Database server at 78% capacity. Consider scaling.", type: "warning", read: false, timestamp: "2025-05-28T14:00:00Z", category: "system" },
  { id: "notif_023", title: "Audit Scheduled", message: "Internal audit for ISO 27001 compliance starts next month.", type: "info", read: false, timestamp: "2025-05-27T12:00:00Z", category: "project" },
  { id: "notif_024", title: "Contract Renewal", message: "Office lease agreement renewal due in 30 days.", type: "warning", read: true, timestamp: "2025-05-25T14:30:00Z", category: "finance" },
  { id: "notif_025", title: "System Performance Degradation", message: "ERP login page latency detected. Team investigating.", type: "error", read: false, timestamp: "2025-05-29T06:30:00Z", category: "system" },
];

// ------------------------------------------------------------
// Leave Requests (25)
// ------------------------------------------------------------
export const leaveRequests = [
  { id: "leave_001", employee: "emp_015", type: "Annual Leave", startDate: "2025-06-10", endDate: "2025-06-15", reason: "Family vacation to Goa", status: "Approved", appliedOn: "2025-05-20" },
  { id: "leave_002", employee: "emp_023", type: "Sick Leave", startDate: "2025-05-22", endDate: "2025-05-24", reason: "Viral fever", status: "Approved", appliedOn: "2025-05-22" },
  { id: "leave_003", employee: "emp_032", type: "Casual Leave", startDate: "2025-06-05", endDate: "2025-06-06", reason: "Personal errand", status: "Pending", appliedOn: "2025-05-28" },
  { id: "leave_004", employee: "emp_044", type: "Sick Leave", startDate: "2025-05-19", endDate: "2025-05-21", reason: "Medical treatment", status: "Approved", appliedOn: "2025-05-18" },
  { id: "leave_005", employee: "emp_066", type: "Annual Leave", startDate: "2025-06-20", endDate: "2025-06-28", reason: "Trip to Europe", status: "Pending", appliedOn: "2025-05-15" },
  { id: "leave_006", employee: "emp_075", type: "Casual Leave", startDate: "2025-06-01", endDate: "2025-06-02", reason: "Sister wedding", status: "Approved", appliedOn: "2025-05-10" },
  { id: "leave_007", employee: "emp_084", type: "Annual Leave", startDate: "2025-05-15", endDate: "2025-05-20", reason: "International travel", status: "Approved", appliedOn: "2025-04-20" },
  { id: "leave_008", employee: "emp_097", type: "Sick Leave", startDate: "2025-05-12", endDate: "2025-05-14", reason: "Food poisoning", status: "Approved", appliedOn: "2025-05-12" },
  { id: "leave_009", employee: "emp_010", type: "Paternity Leave", startDate: "2025-07-01", endDate: "2025-07-15", reason: "Birth of child", status: "Pending", appliedOn: "2025-05-25" },
  { id: "leave_010", employee: "emp_038", type: "Annual Leave", startDate: "2025-06-15", endDate: "2025-06-22", reason: "Family function", status: "Pending", appliedOn: "2025-05-22" },
  { id: "leave_011", employee: "emp_109", type: "Sick Leave", startDate: "2025-05-08", endDate: "2025-05-09", reason: "Migraine", status: "Approved", appliedOn: "2025-05-08" },
  { id: "leave_012", employee: "emp_049", type: "Casual Leave", startDate: "2025-06-03", endDate: "2025-06-04", reason: "Personal work", status: "Rejected", appliedOn: "2025-05-18" },
  { id: "leave_013", employee: "emp_019", type: "Annual Leave", startDate: "2025-06-25", endDate: "2025-07-03", reason: "Trip to Himachal", status: "Approved", appliedOn: "2025-05-01" },
  { id: "leave_014", employee: "emp_028", type: "Sick Leave", startDate: "2025-05-05", endDate: "2025-05-06", reason: "Eye infection", status: "Approved", appliedOn: "2025-05-05" },
  { id: "leave_015", employee: "emp_056", type: "Maternity Leave", startDate: "2025-06-01", endDate: "2025-08-31", reason: "Maternity leave", status: "Approved", appliedOn: "2025-04-15" },
  { id: "leave_016", employee: "emp_022", type: "Casual Leave", startDate: "2025-05-29", endDate: "2025-05-30", reason: "Doctor appointment", status: "Pending", appliedOn: "2025-05-26" },
  { id: "leave_017", employee: "emp_035", type: "Annual Leave", startDate: "2025-07-05", endDate: "2025-07-12", reason: "Temple pilgrimage", status: "Pending", appliedOn: "2025-05-28" },
  { id: "leave_018", employee: "emp_004", type: "Annual Leave", startDate: "2025-06-12", endDate: "2025-06-20", reason: "International business trip", status: "Approved", appliedOn: "2025-05-10" },
  { id: "leave_019", employee: "emp_063", type: "Sick Leave", startDate: "2025-05-18", endDate: "2025-05-18", reason: "Dental procedure", status: "Approved", appliedOn: "2025-05-17" },
  { id: "leave_020", employee: "emp_080", type: "Casual Leave", startDate: "2025-05-10", endDate: "2025-05-10", reason: "Half day - personal", status: "Rejected", appliedOn: "2025-05-08" },
  { id: "leave_021", employee: "emp_002", type: "Annual Leave", startDate: "2025-06-28", endDate: "2025-07-05", reason: "Family reunion", status: "Approved", appliedOn: "2025-05-20" },
  { id: "leave_022", employee: "emp_088", type: "Sick Leave", startDate: "2025-06-02", endDate: "2025-06-03", reason: "Cold and cough", status: "Pending", appliedOn: "2025-05-29" },
  { id: "leave_023", employee: "emp_014", type: "Casual Leave", startDate: "2025-06-08", endDate: "2025-06-08", reason: "Personal day", status: "Approved", appliedOn: "2025-05-28" },
  { id: "leave_024", employee: "emp_068", type: "Annual Leave", startDate: "2025-07-15", endDate: "2025-07-20", reason: "Travel to hometown", status: "Pending", appliedOn: "2025-05-29" },
  { id: "leave_025", employee: "emp_110", type: "Casual Leave", startDate: "2025-06-06", endDate: "2025-06-07", reason: "Exam preparation", status: "Approved", appliedOn: "2025-05-20" },
];

// ------------------------------------------------------------
// Monthly Financials (12 months)
// ------------------------------------------------------------
export const monthlyFinancials = [
  { month: "Jan 2025", revenue: 12500000, expenses: 9800000, profit: 2700000 },
  { month: "Feb 2025", revenue: 13200000, expenses: 10100000, profit: 3100000 },
  { month: "Mar 2025", revenue: 14800000, expenses: 11200000, profit: 3600000 },
  { month: "Apr 2025", revenue: 14200000, expenses: 10800000, profit: 3400000 },
  { month: "May 2025", revenue: 15400000, expenses: 11500000, profit: 3900000 },
  { month: "Jun 2025", revenue: 16100000, expenses: 12000000, profit: 4100000 },
  { month: "Jul 2025", revenue: 15800000, expenses: 11800000, profit: 4000000 },
  { month: "Aug 2025", revenue: 17200000, expenses: 12500000, profit: 4700000 },
  { month: "Sep 2025", revenue: 18500000, expenses: 13200000, profit: 5300000 },
  { month: "Oct 2025", revenue: 17800000, expenses: 13000000, profit: 4800000 },
  { month: "Nov 2025", revenue: 19500000, expenses: 14000000, profit: 5500000 },
  { month: "Dec 2025", revenue: 21000000, expenses: 14800000, profit: 6200000 },
];

// ------------------------------------------------------------
// Transactions (30)
// ------------------------------------------------------------
export const transactions = [
  { id: "trans_001", description: "Q1 SaaS Revenue - Enterprise Clients", amount: 8500000, type: "income", category: "Revenue", date: "2025-01-15", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_002", description: "Employee Salaries - January", amount: 4200000, type: "expense", category: "Salary", date: "2025-01-31", status: "Completed", account: "HDFC Salary Account" },
  { id: "trans_003", description: "AWS Cloud Infrastructure - Jan", amount: 850000, type: "expense", category: "Infrastructure", date: "2025-01-28", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_004", description: "Office Rent - Bangalore HQ", amount: 1250000, type: "expense", category: "Infrastructure", date: "2025-02-01", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_005", description: "Q1 SaaS Revenue - Mid Market", amount: 5200000, type: "income", category: "Revenue", date: "2025-02-10", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_006", description: "Employee Salaries - February", amount: 4250000, type: "expense", category: "Salary", date: "2025-02-28", status: "Completed", account: "HDFC Salary Account" },
  { id: "trans_007", description: "Digital Marketing Campaign - Q1", amount: 1800000, type: "expense", category: "Marketing", date: "2025-02-15", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_008", description: "Software Licenses - Microsoft 365", amount: 750000, type: "expense", category: "Software", date: "2025-03-05", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_009", description: "Client Payment - TechCorp Solutions", amount: 3200000, type: "income", category: "Revenue", date: "2025-03-12", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_010", description: "Employee Salaries - March", amount: 4300000, type: "expense", category: "Salary", date: "2025-03-31", status: "Completed", account: "HDFC Salary Account" },
  { id: "trans_011", description: "Office Equipment Purchase", amount: 450000, type: "expense", category: "Infrastructure", date: "2025-03-20", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_012", description: "Q2 SaaS Revenue - Enterprise", amount: 9200000, type: "income", category: "Revenue", date: "2025-04-05", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_013", description: "Employee Salaries - April", amount: 4350000, type: "expense", category: "Salary", date: "2025-04-30", status: "Completed", account: "HDFC Salary Account" },
  { id: "trans_014", description: "Cloud Infrastructure - Q2", amount: 920000, type: "expense", category: "Infrastructure", date: "2025-04-25", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_015", description: "Google Ads Campaign", amount: 950000, type: "expense", category: "Marketing", date: "2025-05-01", status: "Pending", account: "ICICI Business Account" },
  { id: "trans_016", description: "Client Payment - GlobalTech Inc", amount: 4100000, type: "income", category: "Revenue", date: "2025-05-08", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_017", description: "Employee Salaries - May", amount: 4400000, type: "expense", category: "Salary", date: "2025-05-31", status: "Processing", account: "HDFC Salary Account" },
  { id: "trans_018", description: "Training & Development Program", amount: 350000, type: "expense", category: "Training", date: "2025-05-15", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_019", description: "Q2 SaaS Revenue - SMB", amount: 3800000, type: "income", category: "Revenue", date: "2025-05-22", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_020", description: "Office Supplies - Stationery", amount: 85000, type: "expense", category: "Office Supplies", date: "2025-04-10", status: "Completed", account: "Petty Cash" },
  { id: "trans_021", description: "Legal Retainer - Q2", amount: 400000, type: "expense", category: "Professional Services", date: "2025-04-01", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_022", description: "Client Payment - DataFlow Systems", amount: 2800000, type: "income", category: "Revenue", date: "2025-06-02", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_023", description: "Server Hardware Upgrade", amount: 1800000, type: "expense", category: "Infrastructure", date: "2025-06-05", status: "Pending", account: "ICICI Business Account" },
  { id: "trans_024", description: "Employee Incentives - Q1", amount: 560000, type: "expense", category: "Salary", date: "2025-04-15", status: "Completed", account: "HDFC Salary Account" },
  { id: "trans_025", description: "Annual Maintenance - Office Equipment", amount: 120000, type: "expense", category: "Maintenance", date: "2025-03-10", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_026", description: "Telecom & Internet Services", amount: 210000, type: "expense", category: "Infrastructure", date: "2025-05-05", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_027", description: "Consulting Revenue - Digital Transformation", amount: 15000000, type: "income", category: "Revenue", date: "2025-06-10", status: "Pending", account: "HDFC Current Account" },
  { id: "trans_028", description: "Travel & Conveyance - April", amount: 285000, type: "expense", category: "Travel", date: "2025-05-02", status: "Completed", account: "ICICI Business Account" },
  { id: "trans_029", description: "Insurance Premium - Annual", amount: 920000, type: "expense", category: "Insurance", date: "2025-04-01", status: "Completed", account: "HDFC Current Account" },
  { id: "trans_030", description: "Recruitment Fees - Q2", amount: 180000, type: "expense", category: "HR", date: "2025-05-20", status: "Completed", account: "ICICI Business Account" },
];

// ------------------------------------------------------------
// Expense Categories (12)
// ------------------------------------------------------------
export const expenseCategories = [
  { name: "Salary & Benefits", amount: 52000000, percentage: 42, color: "#4F46E5" },
  { name: "Infrastructure & Cloud", amount: 14500000, percentage: 11.7, color: "#06B6D4" },
  { name: "Marketing & Advertising", amount: 9800000, percentage: 7.9, color: "#F59E0B" },
  { name: "Office Rent & Utilities", amount: 12500000, percentage: 10.1, color: "#EF4444" },
  { name: "Software Licenses", amount: 7200000, percentage: 5.8, color: "#10B981" },
  { name: "Professional Services", amount: 4800000, percentage: 3.9, color: "#8B5CF6" },
  { name: "Travel & Conveyance", amount: 3500000, percentage: 2.8, color: "#EC4899" },
  { name: "Training & Development", amount: 2800000, percentage: 2.3, color: "#14B8A6" },
  { name: "Office Supplies", amount: 1800000, percentage: 1.5, color: "#F97316" },
  { name: "Insurance", amount: 920000, percentage: 0.7, color: "#6366F1" },
  { name: "Maintenance & Repairs", amount: 650000, percentage: 0.5, color: "#A855F7" },
  { name: "Miscellaneous", amount: 850000, percentage: 0.7, color: "#22C55E" },
];

// ------------------------------------------------------------
// KPI Data
// ------------------------------------------------------------
export const kpiData = {
  totalEmployees: 110,
  revenue: 196000000,
  activeProjects: 18,
  inventoryValue: 8925000,
  departmentCount: 20,
  taskCompletionRate: 73,
  revenueGrowth: 18.5,
  employeeGrowth: 12.3,
  projectSuccessRate: 85,
  avgPerformanceScore: 82.5,
  monthlyRevenue: [12500000, 13200000, 14800000, 14200000, 15400000, 16100000, 15800000, 17200000, 18500000, 17800000, 19500000, 21000000],
  monthlyExpenses: [9800000, 10100000, 11200000, 10800000, 11500000, 12000000, 11800000, 12500000, 13200000, 13000000, 14000000, 14800000],
};

// ------------------------------------------------------------
// Chart Data
// ------------------------------------------------------------
export const chartData = {
  revenueTrend: [
    { month: "Jan", value: 12500000 },
    { month: "Feb", value: 13200000 },
    { month: "Mar", value: 14800000 },
    { month: "Apr", value: 14200000 },
    { month: "May", value: 15400000 },
    { month: "Jun", value: 16100000 },
    { month: "Jul", value: 15800000 },
    { month: "Aug", value: 17200000 },
    { month: "Sep", value: 18500000 },
    { month: "Oct", value: 17800000 },
    { month: "Nov", value: 19500000 },
    { month: "Dec", value: 21000000 },
  ],
  employeeGrowth: [
    { month: "Jan", value: 95 },
    { month: "Feb", value: 96 },
    { month: "Mar", value: 98 },
    { month: "Apr", value: 100 },
    { month: "May", value: 102 },
    { month: "Jun", value: 103 },
    { month: "Jul", value: 104 },
    { month: "Aug", value: 105 },
    { month: "Sep", value: 106 },
    { month: "Oct", value: 107 },
    { month: "Nov", value: 108 },
    { month: "Dec", value: 110 },
  ],
  departmentComparison: departments.map(function(d) {
    return { name: d.name, value: d.employeeCount, budget: d.budget };
  }),
  projectPerformance: [
    { status: "Active", count: 18 },
    { status: "Completed", count: 7 },
    { status: "On Hold", count: 2 },
    { status: "Planning", count: 3 },
  ],
  inventoryByCategory: (function() {
    var catMap = {};
    invItems.forEach(function(item) {
      if (!catMap[item.category]) catMap[item.category] = { count: 0, value: 0 };
      catMap[item.category].count += item.stock;
      catMap[item.category].value += item.stock * item.price;
    });
    return Object.keys(catMap).map(function(key) {
      return { name: key, count: catMap[key].count, value: catMap[key].value };
    });
  })(),
  productivityTrend: [
    { month: "Jan", score: 78 },
    { month: "Feb", score: 80 },
    { month: "Mar", score: 82 },
    { month: "Apr", score: 79 },
    { month: "May", score: 84 },
    { month: "Jun", score: 86 },
    { month: "Jul", score: 83 },
    { month: "Aug", score: 87 },
    { month: "Sep", score: 85 },
    { month: "Oct", score: 88 },
    { month: "Nov", score: 90 },
    { month: "Dec", score: 89 },
  ],
};
