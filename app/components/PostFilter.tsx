type PostFilterProps = {
    searchQuery: string;
    onSearchChange: (value: string) => void
}

const PostFilter = ({ searchQuery, onSearchChange }: PostFilterProps) => {
    return ( 
        <div className="mb-6">
            <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 p-[1px] rounded-md mt-1 focus-within:shadow-[0_0_12px_rgba(59,130,246,0.6)] transition">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search Posts..."
                    className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none"
                />
            </div>
        </div>
     );
}
 
export default PostFilter;