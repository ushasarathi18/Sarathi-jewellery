import React, { useState } from "react";

const CategoriesNavbar = ({ onSelectType }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [activeNestedSection, setActiveNestedSection] = useState(null);

  const categoryData = {
    DIAMOND: [
      {
        name: "Rings",
        children: {
          "Ring Style": ["Daily Wear", "Office Wear"],
        },
      },
      {
        name: "Earrings",
        children: {
          "Earring Style": ["Hoops", "Chandeliers"],
        },
      },
      {
        name: "Pendants",
        children: {
          "Pendant Style": ["Heart", "Circular"],
        },
      },
    ],
    
    GOLD: [
      {
        name: "Bangles",
        children: {
          "Bangle Style": ["Plain", "Diamond-studded"],
        },
      },
      {
        name: "Bracelets",
        children: {
          "Bracelet Style": ["Charm", "Chain"],
        },
      },
      {
        name: "Necklace",
        children: {
          "Necklace Style": ["Choker", "Layered"],
        },
      },
    ],
    
    SILVER: [
      {
        name: "Ring",
        children: {
          "Ring Style": ["Design"],
        },
      },
    ],
    
    WATCHES: [
      {
        name: "Luxury",
        children: {
          "Brand": ["TAG Heuer", "Rado"],
        },
      },
      {
        name: "Premium",
        children: {
          "Brand": ["Tissot", "Fossil"],
        },
      },
    ],
    
    GIFT: [
      {
        name: "Occasions",
        children: {
          "Celebration": ["Birthday", "Wedding", "Valentine's Day"],
        },
      },
    ],
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category === activeCategory ? null : category);
    setActiveSubcategory(null);
    setActiveNestedSection(null);
  };

  const handleSubcategoryClick = (subcategory) => {
    setActiveSubcategory(subcategory === activeSubcategory ? null : subcategory);
    setActiveNestedSection(null);
  };

  const handleNestedSectionClick = (section) => {
    setActiveNestedSection(section === activeNestedSection ? null : section);
  };

  const handleFinalClick = (type, category) => {
    // Pass both type and category to differentiate between same-named types
    onSelectType(type, category);
    
    // Reset everything after selection
    setActiveCategory(null);
    setActiveSubcategory(null);
    setActiveNestedSection(null);
  };

  return (
    <nav className="categories-navbar">
      <ul className="category-list">
        {Object.entries(categoryData).map(([category, items]) => (
          <li key={category} onClick={() => handleCategoryClick(category)} className={activeCategory === category ? "active" : ""}>
            {category}
            {activeCategory === category && (
              <ul className="subcategory-list">
                {items.map((item, idx) => {
                  if (typeof item === "string") {
                    return (
                      <li
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFinalClick(item, category);
                        }}
                      >
                        {item}
                      </li>
                    );
                  } else if (typeof item === "object" && item.name) {
                    return (
                      <li key={idx}>
                        <div
                          className="subcategory-item"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSubcategoryClick(item.name);
                          }}
                        >
                          {item.name}
                        </div>
                        {activeSubcategory === item.name && (
                          <ul className="nested-subcategory-list">
                            {Object.entries(item.children).map(([section, types], sIdx) => (
                              <li key={sIdx}>
                                <div
                                  className="nested-section-title"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleNestedSectionClick(section);
                                  }}
                                >
                                  {section}
                                </div>
                                {activeNestedSection === section && (
                                  <ul className="deep-nested-list">
                                    {types.map((type, tIdx) => (
                                      <li
                                        key={tIdx}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleFinalClick(type, category);
                                        }}
                                      >
                                        {type}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }
                  return null;
                })}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default CategoriesNavbar;