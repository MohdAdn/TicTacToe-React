const Square = ({ value, onclick }) => {
  return (
    <div onClick={onclick} className="square">
      <h5>{value}</h5>
    </div>
  );
};
export default Square;
