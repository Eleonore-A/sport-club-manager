

//TODO lui mettre un border et prévoir la redirection
interface RoundButtonProps {
    display: string,

};

export default function RoundButton(props: RoundButtonProps) {

    const { display } = props;

    return (
        <button className="btn btn-circle size-15 bg-transparent">
            <img src={display} alt="Button Icon" />
        </button>
    );
}
