import { useForm, FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import BlockSelector from "./AddNewComponents/ContentBlocks/BlockSelector";
import ContentBlocks from "./AddNewComponents/ContentBlocks/ContentBlocks";
import ContentManager from "./AddNewComponents/ContentBlocks/ContentManager";
import Footer from "./AddNewComponents/Footer";
import Header from "./AddNewComponents/Header";
import Tags from "./AddNewComponents/TagSection";
import TitleSection from "./AddNewComponents/TitleSection";

const AddNew = () => {
    
    const navigate = useNavigate();

    const methods = useForm({
        mode: "onChange",
        defaultValues: {
            title: "",
            description: "",
            tags: [],
            theory: "",
            commands: [{ value: "" }],
            custom: {
                title: "",
                content: ""
            }
        }
    });

    const onSubmit = async (data) => {
        
        console.log("FINAL FORM DATA:", data);

        try {
            const response = await window.api.saveTopic(data);

            console.log("✅ SAVE RESPONSE:", response);

            if (response?.success) {
                console.log("🎉 Topic saved successfully! ID:", response.topicId);

                // ✅ redirect after success
                navigate("/");
                // or navigate("/topics")
            } else {
                console.log("❌ Save failed");
            }

        } catch (err) {
            console.error("❌ Submit error:", err);
        }
    };

    return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className="min-h-screen bg-[#0a0b10] text-white py-2">
                    <div className="max-w-5xl mx-auto px-6">
                        <Header />
                        <TitleSection />
                        <Tags />
                        <ContentManager />
                        <Footer />
                    </div>
                </div>
            </form>
        </FormProvider>
    );
};

export default AddNew;