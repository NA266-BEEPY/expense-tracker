function SummaryCard({title,amount}){
    return(
        <div className="summary-card">
            <h3>{title}</h3>
            <h2>ksh{amount.toLocaleString()}</h2>
        </div>
    );
}
export default SummaryCard;