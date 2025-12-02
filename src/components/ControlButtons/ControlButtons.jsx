export default function ControlButtons({ saveTodos, clearTodos }) {
    return (
        <div id="buttons">
            <button className="save" onClick={saveTodos}>Save</button>
            <button className="clear" onClick={clearTodos}>Clear</button>
            <button className="tips">Tips</button>
        </div>
    );
}
