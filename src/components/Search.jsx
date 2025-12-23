import { FiSearch } from 'react-icons/fi'
const Search = ({searchText, setSearchText}) => {
    return (

        <div className='border-gray-300 border rounded-md m-4 p-2 bg-white' style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FiSearch size={18} color="#9ca3af" />
            <input
            className="placeholder:text-gray-400 placeholder:tracking-tight text-sm outline-none border-none focus:outline-none focus:ring-0"
            placeholder='Search To-Do'
             type="text"
             value={searchText}
             onChange={(e) => setSearchText(e.target.value)}
             />
        </div>
    )
}

export default Search
