import { useState } from "react";
import { ChevronDown, ChevronUp, Search, Star, X } from "lucide-react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

// --- DATA ---
const filterData = {
  type: [
    { id: "classic", label: "Classic teddy bear" },
    { id: "plush", label: "Plush teddy bear" },
    { id: "character", label: "Character teddy bear" },
    { id: "handmade", label: "Handmade teddy bear" },
    { id: "giant", label: "Giant teddy bear" },
  ],
  cityes: [
    { id: "mumbai", label: "Mumbai" },
    { id: "delhi", label: "Delhi" },
    { id: "bengaluru", label: "Bengaluru" },
    { id: "kolkata", label: "Kolkata" },
    { id: "chennai", label: "Chennai" },
    { id: "hyderabad", label: "Hyderabad" },
    { id: "pune", label: "Pune" },
    { id: "ahmedabad", label: "Ahmedabad" },
  ],
  ageGroup: [
    { id: "age0-2", label: "0 - 2 years" },
    { id: "age2-4", label: "2 - 4 years" },
    { id: "age4-5", label: "4 - 5 years" },
    { id: "age5plus", label: "5+ years" },
  ],
  color: [
    { id: "blue", label: "Blue" },
    { id: "pink", label: "Pink" },
    { id: "yellow", label: "Yellow" },
    { id: "red", label: "Red" },
    { id: "multicolor", label: "Multicolor" },
  ],
  customerRating: [
    { id: "rating1", rating: 1 },
    { id: "rating2", rating: 2 },
    { id: "rating3", rating: 3 },
    { id: "rating4", rating: 4 },
    { id: "rating5", rating: 5 },
  ],
  discount: [
    { id: "disc60", label: "60%" },
    { id: "disc50", label: "50%" },
    { id: "disc30", label: "30%" },
    { id: "disc10", label: "10%" },
  ],
  offers: [
    { id: "special", label: "Special offers" },
    { id: "bmsm", label: "Buy more, save more" },
  ],
};

// --- REUSABLE SUB-COMPONENTS ---

const FilterSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="py-4 border-b border-gray-200 last:border-b-0">
      <button
        className="flex items-center justify-between w-full cursor-pointer select-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <h3 className="text-base font-medium text-gray-800">{title}</h3>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && <div className="mt-4 space-y-4">{children}</div>}
    </div>
  );
};

const Checkbox = ({ id, label, checked, onChange }) => (
  <label htmlFor={id} className="flex items-center gap-3 cursor-pointer">
    <input
      id={id}
      type="checkbox"
      className="w-4 h-4 text-black border-gray-400 rounded focus:ring-black"
      checked={checked}
      onChange={onChange}
    />
    <span className="text-sm text-gray-700">{label}</span>
  </label>
);

const RatingCheckbox = ({ id, rating, checked, onChange }) => (
  <label htmlFor={id} className="flex items-center gap-3 cursor-pointer">
    <input
      id={id}
      type="checkbox"
      className="w-4 h-4 text-black border-gray-400 rounded focus:ring-black"
      checked={checked}
      onChange={onChange}
    />
    <div className="flex items-center">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={18}
          className={
            i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
          }
        />
      ))}
    </div>
  </label>
);

// --- MAIN FILTER COMPONENT ---

const initialFilterState = {
  type: [],
  cityes: [],
  ageGroup: [],
  color: [],
  customerRating: [],
  discount: [],
  offers: [],
  price: [0, 10000],
};

function Filter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState(initialFilterState);

  const filteredCities = filterData.cityes.filter((city) =>
    city.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFilterChange = (category, value) => {
    setSelectedFilters((prevFilters) => {
      const currentCategoryFilters = prevFilters[category];
      const newCategoryFilters = currentCategoryFilters.includes(value)
        ? currentCategoryFilters.filter((item) => item !== value)
        : [...currentCategoryFilters, value];

      return {
        ...prevFilters,
        [category]: newCategoryFilters,
      };
    });
  };

  const handlePriceChange = (value) => {
    setSelectedFilters((prev) => ({
      ...prev,
      price: value,
    }));
  };

  const handlePriceInputChange = (e) => {
    const { name, value } = e.target;
    const numValue =
      value === "" ? (name === "min" ? 0 : 10000) : parseInt(value, 10);

    if (isNaN(numValue)) return;

    const newPrice = [...selectedFilters.price];
    const [currentMin, currentMax] = newPrice;

    if (name === "min") {
      const newMin = Math.max(0, Math.min(numValue, currentMax));
      newPrice[0] = newMin;
    } else {
      const newMax = Math.min(10000, Math.max(numValue, currentMin));
      newPrice[1] = newMax;
    }

    handlePriceChange(newPrice);
  };

  const clearFilters = () => {
    setSelectedFilters(initialFilterState);
  };

  const isFilterActive = Object.entries(selectedFilters).some(
    ([key, value]) => {
      if (key === "price") {
        return (
          value[0] !== initialFilterState.price[0] ||
          value[1] !== initialFilterState.price[1]
        );
      }
      return Array.isArray(value) && value.length > 0;
    }
  );

  return (
    <div className="w-full p-4 font-Inter bg-white ">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold">Filters</h2>
        {isFilterActive && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            <X size={12} />
            Clear All
          </button>
        )}
      </div>

      <FilterSection title="Type">
        {filterData.type.map((item) => (
          <Checkbox
            key={item.id}
            id={item.id}
            label={item.label}
            checked={selectedFilters.type.includes(item.id)}
            onChange={() => handleFilterChange("type", item.id)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="flex items-center gap-2 text-sm">
          <div className="relative w-1/2">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              ₹
            </span>
            <input
              type="number"
              name="min"
              value={
                selectedFilters.price[0] === 0 ? "" : selectedFilters.price[0]
              }
              onChange={handlePriceInputChange}
              placeholder="Min"
              className="w-full p-2 text-sm border-gray-300 rounded-md shadow-sm pl-7 focus:border-black focus:ring-black"
            />
          </div>
          <span className="text-gray-400">-</span>
          <div className="relative w-1/2">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              ₹
            </span>
            <input
              type="number"
              name="max"
              value={
                selectedFilters.price[1] === 10000
                  ? ""
                  : selectedFilters.price[1]
              }
              onChange={handlePriceInputChange}
              placeholder="Max"
              className="w-full p-2 text-sm border-gray-300 rounded-md shadow-sm pl-7 focus:border-black focus:ring-black"
            />
          </div>
        </div>
        <div className="px-1">
          <Slider
            range
            min={0}
            max={10000}
            value={selectedFilters.price}
            onChange={handlePriceChange}
            allowCross={false}
            trackStyle={[{ backgroundColor: "#333" }]}
            handleStyle={[
              {
                borderColor: "#333",
                backgroundColor: "white",
                borderWidth: 2,
                opacity: 1,
              },
              {
                borderColor: "#333",
                backgroundColor: "white",
                borderWidth: 2,
                opacity: 1,
              },
            ]}
            railStyle={{ backgroundColor: "#e2e8f0" }}
          />
        </div>
      </FilterSection>

      <FilterSection title="City">
        <div className="relative mb-3">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search size={16} className="text-gray-400" />
          </span>
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 text-sm border-gray-300 rounded-md shadow-sm pl-9 focus:border-black focus:ring-black"
          />
        </div>
        {/* MODIFIED: Removed max-h-48 and overflow-y-auto to disable the scrollbar */}
        <div className="pr-2 space-y-3">
          {filteredCities.map((item) => (
            <Checkbox
              key={item.id}
              id={item.id}
              label={item.label}
              checked={selectedFilters.cityes.includes(item.id)}
              onChange={() => handleFilterChange("cityes", item.id)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Age group">
        {filterData.ageGroup.map((item) => (
          <Checkbox
            key={item.id}
            id={item.id}
            label={item.label}
            checked={selectedFilters.ageGroup.includes(item.id)}
            onChange={() => handleFilterChange("ageGroup", item.id)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Color">
        {filterData.color.map((item) => (
          <Checkbox
            key={item.id}
            id={item.id}
            label={item.label}
            checked={selectedFilters.color.includes(item.id)}
            onChange={() => handleFilterChange("color", item.id)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Customer Rating">
        {filterData.customerRating.map((item) => (
          <RatingCheckbox
            key={item.id}
            id={item.id}
            rating={item.rating}
            checked={selectedFilters.customerRating.includes(item.id)}
            onChange={() => handleFilterChange("customerRating", item.id)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Discount">
        {filterData.discount.map((item) => (
          <Checkbox
            key={item.id}
            id={item.id}
            label={item.label}
            checked={selectedFilters.discount.includes(item.id)}
            onChange={() => handleFilterChange("discount", item.id)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Offers">
        {filterData.offers.map((item) => (
          <Checkbox
            key={item.id}
            id={item.id}
            label={item.label}
            checked={selectedFilters.offers.includes(item.id)}
            onChange={() => handleFilterChange("offers", item.id)}
          />
        ))}
      </FilterSection>
    </div>
  );
}

export default Filter;
