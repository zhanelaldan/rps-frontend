export const CONTRACT_ADDRESS = "0x969240D7638b2998e9028f76550b8Cdaeb7085Ee";

export const ABI = [
	{
		"inputs": [
			{
				"internalType": "uint8",
				"name": "_move",
				"type": "uint8"
			}
		],
		"name": "play",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "games",
		"outputs": [
			{
				"internalType": "address",
				"name": "player",
				"type": "address"
			},
			{
				"internalType": "enum RockPaperScissors.Move",
				"name": "playerMove",
				"type": "uint8"
			},
			{
				"internalType": "enum RockPaperScissors.Move",
				"name": "contractMove",
				"type": "uint8"
			},
			{
				"internalType": "bool",
				"name": "playerWon",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "getLastGame",
		"outputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "player",
						"type": "address"
					},
					{
						"internalType": "enum RockPaperScissors.Move",
						"name": "playerMove",
						"type": "uint8"
					},
					{
						"internalType": "enum RockPaperScissors.Move",
						"name": "contractMove",
						"type": "uint8"
					},
					{
						"internalType": "bool",
						"name": "playerWon",
						"type": "bool"
					}
				],
				"internalType": "struct RockPaperScissors.Game",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];
