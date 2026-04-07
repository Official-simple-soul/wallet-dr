// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";

contract MessageBoard is Ownable {
    string private _message;

    event MessageUpdated(string previousMessage, string newMessage, address indexed updatedBy);

    constructor(string memory initialMessage) Ownable(msg.sender) {
        _message = initialMessage;
    }

    function message() external view returns (string memory) {
        return _message;
    }

    function setMessage(string calldata newMessage) external {
        string memory previous = _message;
        _message = newMessage;
        emit MessageUpdated(previous, newMessage, msg.sender);
    }
}
