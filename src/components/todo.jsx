const ToDo = ({ heading }) => {
  return (
    <div className="all-todos">
      <div className="my-to-do">
        <input type="checkbox" />
        <h3>{heading}</h3>
        <button>...</button>
      </div>
    </div>
  );
};
export default ToDo;
