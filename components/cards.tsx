export default function Cards(props: { title: string, description: string, image: string, link: string }) {
    return (
        <div>
            <div className="flex flex-col rounded-xl border-4 border-accent-foreground w-[400px] h-[400px] 2xl:w-[800px] 2xl:h-[800px] xl:w-[400px] xl:h-[600px]">
                <p className="relative font-space-mono-regular text-xl justify-center left-6 top-10">{props.title}</p>
                <p className="relative font-space-mono-regular text-md justify-center left-1 xl:left-1 top-1/4">{props.description}</p>
                <hr className="relative -mt-15 xl:-mt-20 w-[90%] 2xl:mt-10 ml-6 border-color-foreground border border-accent-foreground"></hr>
                <img className="relative w-[100px] h-[100px] mt-40 left-35 2xl:w-[200px] 2xl:h-[200px] xl:w-[100px] xl:h-[100px] xl:-mt-15 xl:left-36 2xl:left-80 2xl:top-2/4 md:top-100 " src={props.image} alt="" />
                <p className="relative font-space-mono-regular text-xl left-30 justify-center xl:left-28 2xl:left-80 2xl:top-2/4 2xl:mt-10 md:mt-100"><a href={props.link}>View Project</a></p>
            </div>
        </div>
    )
}