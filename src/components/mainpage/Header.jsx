const Header = ({ selectedSyllabus, onSyllabusChange }) => {
  const handleHeaderClick = () => {
    if (window.innerWidth > 768) {
      window.location.reload();
    }
  };

  return (
    <header id="main-header" className="p-3 bg-transparent text-left z-10 w-full flex items-center justify-between">
      <div className="flex items-center">
        <img src="/echo-logo.png" alt="Discere Logo" className="h-5 w-5 md:h-6 md:w-6 mr-2" onClick={handleHeaderClick} />
        <h1
          className="text-lg select-none md:text-2xl font-bold text-cream-50"
          onClick={handleHeaderClick}
        >
          Discere
        </h1>
      </div>
      
      <div className="flex items-center space-x-2">
        <label htmlFor="syllabus-select" className="text-sm md:text-base text-cream-50">
          Syllabus:
        </label>
        <select 
          id="syllabus-select"
          value={selectedSyllabus}
          onChange={(e) => onSyllabusChange(e.target.value)}
          className="bg-stone-800 text-cream-50 border border-stone-600 rounded px-2 py-1 text-sm md:text-base"
        >
          <option value="jee">JEE</option>
          <option value="neet">NEET</option>
        </select>
      </div>
    </header>
  );
};

export default Header;
