export default function Header({ toggleInput }) {
    return (
        <h1>
            <i id="pencil" className="fas fa-pencil-alt" onClick={toggleInput}></i>
        </h1>
    );
}