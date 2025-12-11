// Fake users database - 50+ realistic fake records
// All data is completely fictional for educational purposes

export const fakeUsers = [
    // Admin accounts (IDs 1-5)
    {
        id: 1,
        email: "admin@yahoo-inc.com",
        passwordHash: "5f4dcc3b5aa765d61d8327deb882cf99",
        fullName: "System Administrator",
        phone: "+1-408-555-0101",
        createdAt: "2005-03-15T10:30:00Z",
        lastLogin: "2014-12-10T14:23:45Z",
        isAdmin: true,
        role: "Super Admin",
        department: "IT Security"
    },
    {
        id: 2,
        email: "michael.adams@yahoo-inc.com",
        passwordHash: "e99a18c428cb38d5f260853678922e03",
        fullName: "Michael Adams",
        phone: "+1-408-555-0102",
        createdAt: "2008-07-22T09:15:00Z",
        lastLogin: "2014-12-09T18:45:22Z",
        isAdmin: true,
        role: "Database Admin",
        department: "Engineering"
    },
    {
        id: 3,
        email: "sarah.chen@yahoo-inc.com",
        passwordHash: "d8578edf8458ce06fbc5bb76a58c5ca4",
        fullName: "Sarah Chen",
        phone: "+1-408-555-0103",
        createdAt: "2010-01-10T11:00:00Z",
        lastLogin: "2014-12-10T09:30:15Z",
        isAdmin: true,
        role: "Security Lead",
        department: "IT Security"
    },
    {
        id: 4,
        email: "james.wilson@yahoo-inc.com",
        passwordHash: "25d55ad283aa400af464c76d713c07ad",
        fullName: "James Wilson",
        phone: "+1-408-555-0104",
        createdAt: "2009-05-18T14:20:00Z",
        lastLogin: "2014-12-08T16:12:33Z",
        isAdmin: true,
        role: "Network Admin",
        department: "Operations"
    },
    {
        id: 5,
        email: "emily.brown@yahoo-inc.com",
        passwordHash: "5d41402abc4b2a76b9719d911017c592",
        fullName: "Emily Brown",
        phone: "+1-408-555-0105",
        createdAt: "2011-09-03T08:45:00Z",
        lastLogin: "2014-12-10T11:55:40Z",
        isAdmin: true,
        role: "System Admin",
        department: "IT Security"
    },

    // Regular users (IDs 6-55)
    {
        id: 6,
        email: "john.smith@yahoo.com",
        passwordHash: "098f6bcd4621d373cade4e832627b4f6",
        fullName: "John Smith",
        phone: "+1-212-555-1001",
        createdAt: "2006-02-14T16:30:00Z",
        lastLogin: "2014-12-05T20:15:30Z",
        isAdmin: false,
        securityQuestion: "What is your mother's maiden name?",
        securityAnswer: "Johnson"
    },
    {
        id: 7,
        email: "lisa.johnson@yahoo.com",
        passwordHash: "1a1dc91c907325c69271ddf0c944bc72",
        fullName: "Lisa Johnson",
        phone: "+1-310-555-1002",
        createdAt: "2007-08-20T12:00:00Z",
        lastLogin: "2014-12-08T14:22:15Z",
        isAdmin: false,
        securityQuestion: "What is your pet's name?",
        securityAnswer: "Fluffy"
    },
    {
        id: 8,
        email: "robert.williams@yahoo.com",
        passwordHash: "e10adc3949ba59abbe56e057f20f883e",
        fullName: "Robert Williams",
        phone: "+1-415-555-1003",
        createdAt: "2005-11-30T09:45:00Z",
        lastLogin: "2014-12-09T08:30:45Z",
        isAdmin: false,
        securityQuestion: "What city were you born in?",
        securityAnswer: "Chicago"
    },
    {
        id: 9,
        email: "maria.garcia@yahoo.com",
        passwordHash: "d8578edf8458ce06fbc5bb76a58c5ca4",
        fullName: "Maria Garcia",
        phone: "+1-305-555-1004",
        createdAt: "2008-04-12T15:20:00Z",
        lastLogin: "2014-12-07T19:45:20Z",
        isAdmin: false,
        securityQuestion: "What is your favorite movie?",
        securityAnswer: "Titanic"
    },
    {
        id: 10,
        email: "david.miller@yahoo.com",
        passwordHash: "5f4dcc3b5aa765d61d8327deb882cf99",
        fullName: "David Miller",
        phone: "+1-617-555-1005",
        createdAt: "2009-06-25T10:10:00Z",
        lastLogin: "2014-12-10T12:00:00Z",
        isAdmin: false,
        securityQuestion: "What was your first car?",
        securityAnswer: "Honda Civic"
    },
    {
        id: 11,
        email: "jennifer.davis@yahoo.com",
        passwordHash: "827ccb0eea8a706c4c34a16891f84e7b",
        fullName: "Jennifer Davis",
        phone: "+1-206-555-1006",
        createdAt: "2010-03-08T14:30:00Z",
        lastLogin: "2014-12-06T16:33:12Z",
        isAdmin: false,
        securityQuestion: "What is your favorite book?",
        securityAnswer: "Harry Potter"
    },
    {
        id: 12,
        email: "michael.brown@yahoo.com",
        passwordHash: "e99a18c428cb38d5f260853678922e03",
        fullName: "Michael Brown Jr.",
        phone: "+1-702-555-1007",
        createdAt: "2007-12-18T08:00:00Z",
        lastLogin: "2014-12-04T22:15:45Z",
        isAdmin: false,
        securityQuestion: "What street did you grow up on?",
        securityAnswer: "Oak Street"
    },
    {
        id: 13,
        email: "amanda.wilson@yahoo.com",
        passwordHash: "0d107d09f5bbe40cade3de5c71e9e9b7",
        fullName: "Amanda Wilson",
        phone: "+1-512-555-1008",
        createdAt: "2011-07-04T11:45:00Z",
        lastLogin: "2014-12-09T09:20:30Z",
        isAdmin: false,
        securityQuestion: "What is your favorite food?",
        securityAnswer: "Pizza"
    },
    {
        id: 14,
        email: "christopher.jones@yahoo.com",
        passwordHash: "adff44c5102fca279fce7559abf66fee",
        fullName: "Christopher Jones",
        phone: "+1-303-555-1009",
        createdAt: "2006-09-12T13:15:00Z",
        lastLogin: "2014-12-08T17:40:22Z",
        isAdmin: false,
        securityQuestion: "What is your mother's maiden name?",
        securityAnswer: "Thompson"
    },
    {
        id: 15,
        email: "jessica.anderson@yahoo.com",
        passwordHash: "fe01ce2a7fbac8fafaed7c982a04e229",
        fullName: "Jessica Anderson",
        phone: "+1-404-555-1010",
        createdAt: "2008-11-28T16:00:00Z",
        lastLogin: "2014-12-10T10:45:00Z",
        isAdmin: false,
        securityQuestion: "What was your childhood nickname?",
        securityAnswer: "Jessie"
    },
    {
        id: 16,
        email: "daniel.taylor@yahoo.com",
        passwordHash: "5f4dcc3b5aa765d61d8327deb882cf99",
        fullName: "Daniel Taylor",
        phone: "+1-213-555-1011",
        createdAt: "2009-02-14T09:30:00Z",
        lastLogin: "2014-12-07T14:25:18Z",
        isAdmin: false
    },
    {
        id: 17,
        email: "ashley.thomas@yahoo.com",
        passwordHash: "098f6bcd4621d373cade4e832627b4f6",
        fullName: "Ashley Thomas",
        phone: "+1-602-555-1012",
        createdAt: "2010-05-20T12:45:00Z",
        lastLogin: "2014-12-09T21:10:35Z",
        isAdmin: false
    },
    {
        id: 18,
        email: "matthew.jackson@yahoo.com",
        passwordHash: "25d55ad283aa400af464c76d713c07ad",
        fullName: "Matthew Jackson",
        phone: "+1-503-555-1013",
        createdAt: "2007-04-05T10:00:00Z",
        lastLogin: "2014-12-06T08:55:42Z",
        isAdmin: false
    },
    {
        id: 19,
        email: "stephanie.white@yahoo.com",
        passwordHash: "e10adc3949ba59abbe56e057f20f883e",
        fullName: "Stephanie White",
        phone: "+1-619-555-1014",
        createdAt: "2011-08-15T15:30:00Z",
        lastLogin: "2014-12-08T13:40:28Z",
        isAdmin: false
    },
    {
        id: 20,
        email: "andrew.harris@yahoo.com",
        passwordHash: "1a1dc91c907325c69271ddf0c944bc72",
        fullName: "Andrew Harris",
        phone: "+1-469-555-1015",
        createdAt: "2006-06-30T14:15:00Z",
        lastLogin: "2014-12-10T16:20:55Z",
        isAdmin: false
    },
    // More users...
    {
        id: 21,
        email: "nicole.martin@yahoo.com",
        passwordHash: "d8578edf8458ce06fbc5bb76a58c5ca4",
        fullName: "Nicole Martin",
        phone: "+1-713-555-1016",
        createdAt: "2008-01-22T11:00:00Z",
        lastLogin: "2014-12-05T19:30:40Z",
        isAdmin: false
    },
    {
        id: 22,
        email: "kevin.thompson@yahoo.com",
        passwordHash: "827ccb0eea8a706c4c34a16891f84e7b",
        fullName: "Kevin Thompson",
        phone: "+1-702-555-1017",
        createdAt: "2009-10-08T09:45:00Z",
        lastLogin: "2014-12-09T11:15:22Z",
        isAdmin: false
    },
    {
        id: 23,
        email: "rachel.garcia@yahoo.com",
        passwordHash: "5f4dcc3b5aa765d61d8327deb882cf99",
        fullName: "Rachel Garcia",
        phone: "+1-480-555-1018",
        createdAt: "2010-12-03T16:30:00Z",
        lastLogin: "2014-12-07T20:45:15Z",
        isAdmin: false
    },
    {
        id: 24,
        email: "brian.martinez@yahoo.com",
        passwordHash: "e99a18c428cb38d5f260853678922e03",
        fullName: "Brian Martinez",
        phone: "+1-858-555-1019",
        createdAt: "2007-07-19T13:00:00Z",
        lastLogin: "2014-12-08T10:20:38Z",
        isAdmin: false
    },
    {
        id: 25,
        email: "lauren.robinson@yahoo.com",
        passwordHash: "0d107d09f5bbe40cade3de5c71e9e9b7",
        fullName: "Lauren Robinson",
        phone: "+1-407-555-1020",
        createdAt: "2011-04-25T08:15:00Z",
        lastLogin: "2014-12-10T14:55:42Z",
        isAdmin: false
    },
    {
        id: 26,
        email: "ryan.clark@yahoo.com",
        passwordHash: "098f6bcd4621d373cade4e832627b4f6",
        fullName: "Ryan Clark",
        phone: "+1-704-555-1021",
        createdAt: "2006-11-14T10:30:00Z",
        lastLogin: "2014-12-06T17:30:55Z",
        isAdmin: false
    },
    {
        id: 27,
        email: "megan.rodriguez@yahoo.com",
        passwordHash: "25d55ad283aa400af464c76d713c07ad",
        fullName: "Megan Rodriguez",
        phone: "+1-816-555-1022",
        createdAt: "2008-09-05T14:45:00Z",
        lastLogin: "2014-12-09T22:10:18Z",
        isAdmin: false
    },
    {
        id: 28,
        email: "justin.lewis@yahoo.com",
        passwordHash: "e10adc3949ba59abbe56e057f20f883e",
        fullName: "Justin Lewis",
        phone: "+1-901-555-1023",
        createdAt: "2009-03-28T12:00:00Z",
        lastLogin: "2014-12-04T09:45:32Z",
        isAdmin: false
    },
    {
        id: 29,
        email: "amber.lee@yahoo.com",
        passwordHash: "1a1dc91c907325c69271ddf0c944bc72",
        fullName: "Amber Lee",
        phone: "+1-615-555-1024",
        createdAt: "2010-07-12T15:15:00Z",
        lastLogin: "2014-12-08T12:35:48Z",
        isAdmin: false
    },
    {
        id: 30,
        email: "tyler.walker@yahoo.com",
        passwordHash: "d8578edf8458ce06fbc5bb76a58c5ca4",
        fullName: "Tyler Walker",
        phone: "+1-502-555-1025",
        createdAt: "2007-02-18T09:30:00Z",
        lastLogin: "2014-12-10T18:20:05Z",
        isAdmin: false
    },
    // International users
    {
        id: 31,
        email: "hans.mueller@yahoo.de",
        passwordHash: "827ccb0eea8a706c4c34a16891f84e7b",
        fullName: "Hans Müller",
        phone: "+49-30-555-1001",
        createdAt: "2008-05-10T10:00:00Z",
        lastLogin: "2014-12-09T15:40:22Z",
        isAdmin: false,
        country: "Germany"
    },
    {
        id: 32,
        email: "sophie.dubois@yahoo.fr",
        passwordHash: "5f4dcc3b5aa765d61d8327deb882cf99",
        fullName: "Sophie Dubois",
        phone: "+33-1-555-1002",
        createdAt: "2009-08-22T14:30:00Z",
        lastLogin: "2014-12-08T11:25:18Z",
        isAdmin: false,
        country: "France"
    },
    {
        id: 33,
        email: "yuki.tanaka@yahoo.co.jp",
        passwordHash: "e99a18c428cb38d5f260853678922e03",
        fullName: "Yuki Tanaka",
        phone: "+81-3-555-1003",
        createdAt: "2007-11-05T08:45:00Z",
        lastLogin: "2014-12-10T04:15:35Z",
        isAdmin: false,
        country: "Japan"
    },
    {
        id: 34,
        email: "carlos.silva@yahoo.com.br",
        passwordHash: "0d107d09f5bbe40cade3de5c71e9e9b7",
        fullName: "Carlos Silva",
        phone: "+55-11-555-1004",
        createdAt: "2010-02-14T16:00:00Z",
        lastLogin: "2014-12-07T23:50:42Z",
        isAdmin: false,
        country: "Brazil"
    },
    {
        id: 35,
        email: "emma.wright@yahoo.co.uk",
        passwordHash: "098f6bcd4621d373cade4e832627b4f6",
        fullName: "Emma Wright",
        phone: "+44-20-555-1005",
        createdAt: "2006-09-30T12:15:00Z",
        lastLogin: "2014-12-09T19:30:28Z",
        isAdmin: false,
        country: "United Kingdom"
    },
    {
        id: 36,
        email: "ahmed.hassan@yahoo.com",
        passwordHash: "25d55ad283aa400af464c76d713c07ad",
        fullName: "Ahmed Hassan",
        phone: "+20-2-555-1006",
        createdAt: "2011-06-18T09:00:00Z",
        lastLogin: "2014-12-06T14:45:55Z",
        isAdmin: false,
        country: "Egypt"
    },
    {
        id: 37,
        email: "maria.santos@yahoo.es",
        passwordHash: "e10adc3949ba59abbe56e057f20f883e",
        fullName: "María Santos",
        phone: "+34-91-555-1007",
        createdAt: "2008-12-25T11:30:00Z",
        lastLogin: "2014-12-08T20:10:15Z",
        isAdmin: false,
        country: "Spain"
    },
    {
        id: 38,
        email: "luca.rossi@yahoo.it",
        passwordHash: "1a1dc91c907325c69271ddf0c944bc72",
        fullName: "Luca Rossi",
        phone: "+39-06-555-1008",
        createdAt: "2009-04-08T15:45:00Z",
        lastLogin: "2014-12-10T09:35:42Z",
        isAdmin: false,
        country: "Italy"
    },
    {
        id: 39,
        email: "anna.petrov@yahoo.ru",
        passwordHash: "d8578edf8458ce06fbc5bb76a58c5ca4",
        fullName: "Anna Petrov",
        phone: "+7-495-555-1009",
        createdAt: "2010-10-12T10:00:00Z",
        lastLogin: "2014-12-07T16:20:38Z",
        isAdmin: false,
        country: "Russia"
    },
    {
        id: 40,
        email: "wei.zhang@yahoo.com.cn",
        passwordHash: "827ccb0eea8a706c4c34a16891f84e7b",
        fullName: "Wei Zhang",
        phone: "+86-10-555-1010",
        createdAt: "2007-03-20T13:30:00Z",
        lastLogin: "2014-12-09T06:55:22Z",
        isAdmin: false,
        country: "China"
    },
    // Additional users to reach 50
    {
        id: 41,
        email: "samantha.king@yahoo.com",
        passwordHash: "5f4dcc3b5aa765d61d8327deb882cf99",
        fullName: "Samantha King",
        phone: "+1-425-555-1026",
        createdAt: "2011-01-05T08:00:00Z",
        lastLogin: "2014-12-08T15:20:45Z",
        isAdmin: false
    },
    {
        id: 42,
        email: "brandon.scott@yahoo.com",
        passwordHash: "e99a18c428cb38d5f260853678922e03",
        fullName: "Brandon Scott",
        phone: "+1-614-555-1027",
        createdAt: "2008-06-15T14:15:00Z",
        lastLogin: "2014-12-10T11:40:32Z",
        isAdmin: false
    },
    {
        id: 43,
        email: "victoria.green@yahoo.com",
        passwordHash: "0d107d09f5bbe40cade3de5c71e9e9b7",
        fullName: "Victoria Green",
        phone: "+1-513-555-1028",
        createdAt: "2009-09-28T10:30:00Z",
        lastLogin: "2014-12-06T18:55:18Z",
        isAdmin: false
    },
    {
        id: 44,
        email: "jacob.adams@yahoo.com",
        passwordHash: "098f6bcd4621d373cade4e832627b4f6",
        fullName: "Jacob Adams",
        phone: "+1-801-555-1029",
        createdAt: "2010-04-10T12:45:00Z",
        lastLogin: "2014-12-09T07:30:55Z",
        isAdmin: false
    },
    {
        id: 45,
        email: "olivia.baker@yahoo.com",
        passwordHash: "25d55ad283aa400af464c76d713c07ad",
        fullName: "Olivia Baker",
        phone: "+1-505-555-1030",
        createdAt: "2007-08-03T16:00:00Z",
        lastLogin: "2014-12-08T21:15:42Z",
        isAdmin: false
    },
    {
        id: 46,
        email: "ethan.nelson@yahoo.com",
        passwordHash: "e10adc3949ba59abbe56e057f20f883e",
        fullName: "Ethan Nelson",
        phone: "+1-402-555-1031",
        createdAt: "2011-11-20T09:15:00Z",
        lastLogin: "2014-12-10T13:05:28Z",
        isAdmin: false
    },
    {
        id: 47,
        email: "isabella.carter@yahoo.com",
        passwordHash: "1a1dc91c907325c69271ddf0c944bc72",
        fullName: "Isabella Carter",
        phone: "+1-918-555-1032",
        createdAt: "2008-02-28T11:30:00Z",
        lastLogin: "2014-12-07T10:40:15Z",
        isAdmin: false
    },
    {
        id: 48,
        email: "noah.mitchell@yahoo.com",
        passwordHash: "d8578edf8458ce06fbc5bb76a58c5ca4",
        fullName: "Noah Mitchell",
        phone: "+1-405-555-1033",
        createdAt: "2009-07-14T13:45:00Z",
        lastLogin: "2014-12-09T16:25:38Z",
        isAdmin: false
    },
    {
        id: 49,
        email: "sophia.perez@yahoo.com",
        passwordHash: "827ccb0eea8a706c4c34a16891f84e7b",
        fullName: "Sophia Perez",
        phone: "+1-520-555-1034",
        createdAt: "2010-09-05T15:00:00Z",
        lastLogin: "2014-12-08T08:50:22Z",
        isAdmin: false
    },
    {
        id: 50,
        email: "mason.roberts@yahoo.com",
        passwordHash: "5f4dcc3b5aa765d61d8327deb882cf99",
        fullName: "Mason Roberts",
        phone: "+1-757-555-1035",
        createdAt: "2007-05-22T10:00:00Z",
        lastLogin: "2014-12-10T19:35:45Z",
        isAdmin: false
    }
];

// Statistics based on fake data
export const dataStats = {
    totalUsers: 3000000000,
    compromisedAccounts: 3000000000,
    adminAccounts: 5,
    countriesAffected: 196,
    dataSize: "2.8 TB",
    breachDate: "2014-12-10",
    discoveryDate: "2016-09-22"
};
