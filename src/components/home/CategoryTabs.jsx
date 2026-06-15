import React from "react";
import { Tabs, Tab } from "@mui/material";
import useProductStore from "../../store/useProductStore";

const CategoryTabs = () => {
  const { categories, activeCategory, setCategory } = useProductStore();

  const handleChange = (event, newValue) => {
    setCategory(newValue);
  };

  return (
    <div className="flex justify-center mt-2 mb-6">
      <Tabs
        value={activeCategory}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          "& .MuiTab-root": {
            textTransform: "none",
            fontWeight: 500,
            fontSize: "14px",
            color: "#6b7280",
            minWidth: "auto",
            px: 2,
          },
          "& .Mui-selected": {
            color: "#06b6d4 !important",
            fontWeight: 700,
          },
          "& .MuiTabs-indicator": {
            backgroundColor: "#06b6d4",
            height: 3,
            borderRadius: 2,
          },
        }}
      >
        {categories.map((cat) => (
          <Tab key={cat} label={cat} value={cat} />
        ))}
      </Tabs>
    </div>
  );
};

export default CategoryTabs;
