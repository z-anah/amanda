"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"
import { useWorkflowStore } from "@/lib/workflow-store"

const promptSuggestions = [
	{
		label: "Enter invoice into Procore",
		prompt:
			"When an invoice comes in, check for the job, vendor, and contract. Then enter into Procore under the right commitment, attach the invoice, and tag it to the right cost code. Check the total adds up and save.",
	},
	{
		label: "Follow-up with consultant",
		prompt:
			"Send to the consultant with the project info and documents you need. Ask for to get it by a specific date. If you don't hear back, follow up every three days. Loop in the PM after the third attempt.",
	},
	{
		label: "Fill out work permit",
		prompt:
			"Find the work permit template for the site. Fill it out with the project info, location details, and work we're doing. Check off any non-standard work or special requirements, like after-hours work.",
	},
]

async function fetchWorkflow(processMessage: string) {
	const response = await fetch("https://engine-dev.bylinea.com/landing/workflow", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			process_message: processMessage,
			return_sample: true,
		}),
	})
	const data = await response.json()
	return data
}

export function HeroSection() {
	const [inputValue, setInputValue] = useState("")
	const [isLoading, setIsLoading] = useState(false)
	const router = useRouter()
	const setWorkflowData = useWorkflowStore((state) => state.setWorkflowData)

	const handleSuggestionClick = (prompt: string) => {
		setInputValue(prompt)
	}

	const handleSubmit = async () => {
		if (!inputValue.trim()) return

		setIsLoading(true)

		try {
			const data = await fetchWorkflow(inputValue)
			console.log("[v0] API Response:", data)

			setWorkflowData(data)
			router.push("/workflow-builder")
		} catch (error) {
			console.error("[v0] Error submitting process:", error)
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<section className="relative min-h-[70vh] flex items-center justify-center px-4 py-16 md:py-24 bg-gradient-to-b from-background via-background to-secondary/20">
			<div className="max-w-4xl mx-auto text-center space-y-8">
				<h1 className="text-4xl md:text-6xl lg:text-7xl font-normal text-balance leading-tight tracking-[-0.125rem]">
					AI-Powered{" "}
					<span className="emphasis">Project Admin</span> for Construction Teams
				</h1>

				<p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto whitespace-nowrap">
					Accurate data entry. Automatic follow-ups. Forms completed in minutes.
				</p>

				<div className="max-w-3xl mx-auto mt-12 space-y-4">
					<div className="relative group">
						<textarea
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							placeholder="Describe your process"
							className="w-full min-h-[120px] px-6 py-4 rounded-2xl border-2 border-border bg-card text-card-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-muted-foreground"
						/>
						<Button
							size="icon"
							onClick={handleSubmit}
							disabled={!inputValue.trim() || isLoading}
							className="absolute bottom-4 right-4 rounded-full w-12 h-12 bg-primary hover:bg-primary/90 disabled:opacity-50"
						>
							<ArrowUpRight className="h-5 w-5" />
						</Button>
					</div>

					<div className="flex flex-wrap gap-2 justify-center">
						{promptSuggestions.map((suggestion, index) => (
							<Button
								key={index}
								variant="outline"
								size="sm"
								onClick={() => handleSuggestionClick(suggestion.prompt)}
								className="rounded-full hover:bg-primary/10 hover:text-primary hover:border-primary transition-all"
							>
								{suggestion.label}
							</Button>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
