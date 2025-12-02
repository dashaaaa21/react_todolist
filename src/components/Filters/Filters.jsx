export default function Filters({ setFilter }) {
    return (
        <div id="buttons-filter">
            <button className="filter all" onClick={() => 
                setFilter("all")}>
                all
            </button>
            <button className="filter active" onClick={() => 
                setFilter("active")}>
                active
            </button>
            <button className="filter performed" onClick={() => 
                setFilter("performed")}>
                performed
            </button>
        </div>
    );
}