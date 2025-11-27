import AgentPrompt from "../landing/AgentPrompt";

export default function AgentPromptExample() {
  return (
    <AgentPrompt
      onSubmit={(prompt) => console.log("Submitted:", prompt)}
      isLoading={false}
    />
  );
}
