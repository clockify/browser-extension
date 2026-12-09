// Project page header (list, board and other views)
clockifyButton.render(
	'.project-title-wrapper:not(.clockify)',
	{ observe: true, onNavigationRerender: true },
	projectTitle => {
		if ($('.clockifyButton', projectTitle)) return;

		const projectName = () => text('[data-slate-editor]', projectTitle);
		const description = projectName;

		const link = clockifyButton.createButton({ description, projectName });
		const container = createContainer(link);

		container.classList.add('clockify-taskade-project');

		projectTitle.append(container);
	}
);

// Task rows (list and board views)
clockifyButton.render(
	'[data-node-id] .title .right-side:not(.clockify)',
	{
		observe: true,
		onNavigationRerender: true,
		showTimerOnhover: '[data-node-id] .title',
	},
	rightSide => {
		if ($('.clockifyButton', rightSide)) return;

		const taskTitle = rightSide.closest('.title');

		const taskName = () => text('[data-slate-editor]', taskTitle);
		const description = taskName;
		const projectName = () => taskadeProjectName();

		const entry = { description, projectName, taskName, small: true };

		const link = clockifyButton.createButton(entry);

		rightSide.prepend(link);
	}
);

function taskadeProjectName() {
	return text('.project-title [data-slate-editor]');
}

applyStyles(`
	.clockify-taskade-project {
		display: flex;
		align-items: center;
		align-self: flex-start;
		flex-shrink: 0;
		height: 28px;
		margin-left: 12px;
	}
	[data-node-id] .title .right-side .clockifyButton {
		align-items: center;
		flex-shrink: 0;
		margin-right: 4px;
	}
`);
