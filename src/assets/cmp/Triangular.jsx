export function Triangular({ angle1, angle2 }) {

    return (
        <section className="triangular">
            <div className="black" style={{ transform: `rotate(${90-(90 - angle2 +angle1)}deg)` }} />

            <div className="blue " style={{ transform: `rotate(${-angle1}deg)` }} />
            <div id="red" className="red" style={{ transform: `rotate(${90 - angle2}deg)` }} />
        </section>


    )
}