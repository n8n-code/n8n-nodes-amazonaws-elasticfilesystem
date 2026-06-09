import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsElasticfilesystem implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Elasticfilesystem',
		name: 'N8nDevAmazonawsElasticfilesystem',
		icon: { light: 'file:./amazonaws-elasticfilesystem.png', dark: 'file:./amazonaws-elasticfilesystem.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Amazon EFS provides scalable file storage for EC2 Linux and Mac instances.',
		defaults: { name: 'Amazonaws Elasticfilesystem' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsElasticfilesystemApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
