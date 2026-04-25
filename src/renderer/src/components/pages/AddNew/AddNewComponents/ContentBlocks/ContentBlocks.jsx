import TheoryBlock from "./Blocks/TheoryBlock";
import CommandsBlock from "./Blocks/CommandsBlock";
import CustomBlock from "./Blocks/CustomBlock";

const ContentBlocks = ({ activeBlocks }) => {
    return (
        <div className="space-y-6">
            <TheoryBlock />
            {activeBlocks.includes("Commands") && <CommandsBlock />}
            {activeBlocks.includes("Custom") && <CustomBlock />}
        </div>
    );
};

export default ContentBlocks;