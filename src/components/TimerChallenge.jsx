export default function TimerChallenge ({title, targetTime}) {
    return (
        <section className="challenge-card">
            <h2>{title}</h2>
            <p>
                {targetTime} second {targetTime > 1 ? 'S' : ''}
            </p>
<p>
    <button> 
        Start challenge
    </button>
</p>
<p className="">
    Timer is running... / Timer inactive</p>
        </section>
    );
}