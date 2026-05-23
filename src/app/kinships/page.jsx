import Friends from "@/components/friends/Friends";
import friends from "../../../public/friends.json"

const KinshipPage = async () => {
    const data = await friends;
    console.log(data);
    return (
        <div>
            <h1 className="text-2xl font-semibold mb-4">Your Friends </h1>
            {
                <Friends data={data} />
            }
        </div>
    );
};

export default KinshipPage;