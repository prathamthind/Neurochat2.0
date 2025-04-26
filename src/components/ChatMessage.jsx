import React from "react"

const ChatMessage = ({ message, darkMode }) => {
	const { content, isUser, tone, style, isError } = message

	return (
		<div className={`flex mb-3 ${isUser ? "justify-end" : "justify-start"}`}>
			<div
				className={`max-w-[85%] sm:max-w-[80%] md:max-w-[70%] p-2 sm:p-3 rounded-lg shadow ${
					isUser
						? "bg-black text-white"
						: isError
						? darkMode
							? "bg-red-900 text-white"
							: "bg-red-100 text-red-800"
						: darkMode
						? "bg-gray-700 text-white"
						: "bg-gray-100 text-gray-800"
				}`}
			>
				<div className="whitespace-pre-wrap text-xs sm:text-sm">{content}</div>

				{!isUser && !isError && tone && style && (
					<div className="mt-2 flex flex-wrap gap-1 sm:gap-2">
						<span
							className={`text-[10px] sm:text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full ${
								darkMode
									? "bg-gray-600 text-gray-300"
									: "bg-gray-200 text-gray-700"
							}`}
						>
							{tone}
						</span>
						<span
							className={`text-[10px] sm:text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full ${
								darkMode
									? "bg-gray-600 text-gray-300"
									: "bg-gray-200 text-gray-700"
							}`}
						>
							{style}
						</span>
					</div>
				)}
			</div>
		</div>
	)
}

export default ChatMessage
