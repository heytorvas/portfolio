import type {
	Experience,
	ExperienceClient,
	ExperienceProject,
} from "./types.ts";

export const PROCESS_TOOLS = ["Scrum", "XP", "Kanban", "GitLab"] as const;

const PROCESS_TOOL_SET = new Set<string>(PROCESS_TOOLS);

export function isProcessTool(tool: string): boolean {
	return PROCESS_TOOL_SET.has(tool);
}

export function experienceClients(job: Experience): ExperienceClient[] {
	return job.clients ?? [];
}

export function experienceProjects(job: Experience): ExperienceProject[] {
	const clients = experienceClients(job);
	if (clients.length > 0) {
		return clients.flatMap((client) => client.projects);
	}
	return job.projects ?? [];
}

export function experienceStack(job: Experience): string[] {
	const clients = experienceClients(job);
	if (clients.length > 0) {
		return [...new Set(clients.flatMap((client) => client.stack))];
	}
	return job.stack ?? [];
}
