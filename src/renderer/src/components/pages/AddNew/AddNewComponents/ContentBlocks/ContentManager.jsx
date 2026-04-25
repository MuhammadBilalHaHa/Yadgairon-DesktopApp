import { useState } from "react";
import BlockSelector from "./BlockSelector";
import ContentBlocks from "./ContentBlocks";

const ContentManager = () => {
    const [activeBlocks, setActiveBlocks] = useState([
        "Theory"
    ]);

    return (
        <div>
            <BlockSelector
                activeBlocks={activeBlocks}
                setActiveBlocks={setActiveBlocks}
            />

            <ContentBlocks activeBlocks={activeBlocks} />
        </div>
    );
};

export default ContentManager;