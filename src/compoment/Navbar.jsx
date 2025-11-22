export default function Navbar(){
    return(
        <nav>
            <div className="flex flex-row px-10 justify-between items-center px-10 py-5 bg-purple-100 fixed w-full ">
                <div className="flex flex-row gap-2 justify-center items-center gap-5">
                <div className="bg-green-300 rounded-full size-16 flex justify-center items-center text-lg font-bold text-white">K</div>
                <h2 className="text-2xl font-bold">Nicolas</h2>
                </div>
                <div className="flex flex-row justify-between gap-5 list-none text-2xl">
                    <li>Home</li>
                    <li>About</li>
                    
                    <li>Projects</li>
                    <li>Skills</li>
                    <li>Contract</li>
                </div>
            </div>
        </nav>
    );
}