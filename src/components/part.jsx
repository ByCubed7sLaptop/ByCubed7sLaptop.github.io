import styles from "./part.module.css";

export default function Part({
    children,
    style,
    className,
    contentStyle,
    contentClassName
}) {
    return (
        <div className={styles.part + " " + className} style={style}>
                <div className={styles.content + " " + contentClassName} >
                    {children}
                </div>
        </div>
    );
}
