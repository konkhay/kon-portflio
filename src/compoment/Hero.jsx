import cat from '../assets/cat.png'
export default function Hero(){
    return(
    <section className="bg-purple-50 h-200 text-black  overflow-hidden pt-30 px-10 flex flex-row justify-between items-center">
        <div className='w-1/2 flex flex-col gap-3 '>
            <h1 className='w-3/4 text-4xl font-bold'>Hello, I'm Nicolas Kon</h1>
            <p className='w-3/4'>I'm a Freelanc Frontend-developer and mainly focus on React and NextJS Projects based in Taipei,Taiwan</p>
            <button>Say Hello!</button>
            <div className='flex flex-row gap-2 '>
                <div>
                <h2>15Years</h2>
                <p>Experience</p>
                </div>
                <div>
                    <h2>100+</h2>
                    <p>projects completed</p>
                </div>
                <div>
                <h2>45+</h2>
                <p>Happy clients </p>
                </div>

            </div>
        </div>
        <div className=" w-1/2 h-150 rounded-xl bg-purple-200 flex justify-center items-center ">
            <img className='h-150 overflow-hidden ' src={cat} alt="cat photo" />
        </div>

    </section>
    )
}
// ...