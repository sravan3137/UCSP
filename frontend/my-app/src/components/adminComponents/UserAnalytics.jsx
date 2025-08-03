import { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

const COLORS = [
    // "#1D3557", // dark blue
    "#457B9D", // desaturated blue
    // "#A8DADC", // soft teal
    "#F4A261", // muted orange
    "#E76F51", // coral red
  ];
  

const usersData = {
  students: {
    "1st Year": {
      A: ["Alice", "Aaron"],
      B: ["Abby", "Andrew"],
    },
    "2nd Year": {
      A: ["Bob", "Bella"],
      B: ["Ben", "Bianca"],
    },
    "3rd Year": {
      A: ["Carl", "Catherine"],
    },
    "4th Year": {
      A: ["Derek", "Diana"],
    },
  },
  faculty: ["Prof. X", "Dr. Y", "Ms. Z"],
  admin: ["Admin1", "Admin2"],
};

// For the main pie chart
const mainPieData = [
  { name: "Students", value: 20 },
  { name: "Faculty", value: 3 },
  { name: "Admin", value: 2 },
];

const yearBarData = Object.entries(usersData.students).map(([year, sections]) => ({
  year,
  count: Object.values(sections).reduce((acc, arr) => acc + arr.length, 0),
}));

export function UserAnalytics ()  {
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);

  const handleMainPieClick = (entry) => {
    setSelectedRole(entry.name);
    setSelectedYear(null);
    setSelectedSection(null);
  };

  const handleBarClick = (data) => {
    setSelectedYear(data.year);
    setSelectedSection(null);
  };

  const handleSectionPieClick = (entry) => {
    setSelectedSection(entry.name);
  };

  const getSectionPieData = () => {
    if (!selectedYear) return [];
    const sections = usersData.students[selectedYear];
    return Object.entries(sections).map(([section, students]) => ({
      name: section,
      value: students.length,
    }));
  };
  function help(){
    if(selectedYear) {
        console.log("SY");
        return 'grid-cols-3';
    }if(selectedRole) {
        console.log("SR");
        return 'grid-cols-2';
    }
    console.log("SN");
    return 'grid-cols-1';
  }
  return (
    <div className="p-8 min-h-screen bg-gray-200 text-center ">
        <h1 className="text-3xl font-bold text-[#00778A] mb-12">User Overview</h1>
        <div className={` flex flox-row justify-center`}>
      

      {/* Main Pie Chart */}
      {/* {!selectedRole && 
      ( */}
        <div>
        <h2 className="text-xl font-semibold mb-4">Users</h2>
        <PieChart width={400} height={300}>
          <Pie
            data={mainPieData}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
            onClick={handleMainPieClick}
          >
            {mainPieData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
        </div>
      {/* )} */}

      {/* Faculty/Admin Table */}
      {/* {(selectedRole === "Faculty" || selectedRole === "Admin" || selectedSection) && (
        <div className="mx-auto w-fit">
          <h2 className="text-xl font-semibold mb-4">{selectedRole} List</h2>
          <table className="border border-gray-400 mx-auto">
            <thead>
              <tr className="bg-[#00778A] text-white">
                <th className="px-4 py-2">Name</th>
              </tr>
            </thead>
            <tbody>
              {usersData[selectedRole.toLowerCase()].map((name, index) => (
                <tr key={index}>
                  <td className="border px-4 py-2">{name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )} */}

      {/* Student → Year Bar Chart */}
      {/* {(selectedRole === "Students" || selectedYear) && ( */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Students by Year</h2>
          <BarChart width={500} height={300} data={yearBarData} onClick={({ activeLabel }) => {
            const clicked = yearBarData.find((y) => y.year === activeLabel);
            if (clicked) handleBarClick(clicked);
          }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#00778A" />
          </BarChart>
        </div>
      {/* )} */}

      {/* Year → Section Pie Chart */}
      {(selectedYear && !selectedSection) && (
        <div>
          <h2 className="text-xl font-semibold mb-4">{selectedYear} - Students by Section</h2>
          <PieChart width={400} height={300}>
            <Pie
              data={getSectionPieData()}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
              // onClick={handleSectionPieClick}
            >
              {getSectionPieData().map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
       )} 

      {/* Section → Student Table */}
      {/* {selectedSection && ( */}
        {/* // <div className="mx-auto w-fit">
        //   <h2 className="text-xl font-semibold mb-4">
        //     {selectedYear} - Section {selectedSection} Students
        //   </h2>
        //   <table className="border border-gray-400 mx-auto">
        //     <thead>
        //       <tr className="bg-[#00778A] text-white">
        //         <th className="px-4 py-2">Name</th>
        //       </tr>
        //     </thead>
        //     <tbody>
        //       {usersData.students[selectedYear][selectedSection].map((name, index) => ( */}
        {/* //         <tr key={index}>
        //           <td className="border px-4 py-2">{name}</td>
        //         </tr>
        //       ))}
        //     </tbody>
        //   </table> */}
        {/* // </div> */}
    {/* //   )} */}
      </div>
    </div>
  );
};

// export default InteractiveHierarchy;
