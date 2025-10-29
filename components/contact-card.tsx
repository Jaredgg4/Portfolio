export default function ContactCard(props: { title: string, link: string}) {
    return (
        <div>
            <div className="flex flex-col rounded border-4 border-accent-foreground w-[138px] 2xl:w-[844px] h-[150px] md:w-[475px] md:h-[150px]">
                <p className="text-color-foreground font-space-mono-regular text-xl ml-5 mt-10"><a href={props.link}>{props.title}</a></p>
            </div>
        </div>
    )
}