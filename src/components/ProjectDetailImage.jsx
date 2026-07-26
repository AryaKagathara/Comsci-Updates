import Image from "next/image";

const ProjectDetailImage = ({ project }) => {
    if (!project || !Array.isArray(project.images)) return null;

    const defaultAlt = [project.title, project.description].filter(Boolean).join(". ");

    return (
        <div className="project_imagewrap">
            {project.images.map((item, index) => {
                const src = typeof item === "string" ? item : (item?.src || item?.url || item?.image);
                const itemAlt = typeof item === "object" && item?.alt ? item.alt.trim() : "";
                const alt = itemAlt !== "" ? itemAlt : defaultAlt;

                if (!src) return null;

                return (
                    <div key={index} className="images_wrapper_block">
                        <Image
                            src={src}
                            alt={alt}
                            width={1000}
                            height={1000}
                            unoptimized
                        />
                    </div>
                );
            })}
        </div>
    );
};

export default ProjectDetailImage;