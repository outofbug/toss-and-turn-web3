// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";

/// @title Toss & Turn First Steps Badge
/// @notice Non-transferable participation badge for the first 100 claimants.
/// @dev User-facing copy may call this achievement "Primeiros Passos".
/// @dev This badge has no gameplay, score, prize, payment, yield, or withdrawal logic.
contract TossAndTurnFirstStepsBadge is ERC721 {
    uint256 public constant MAX_SUPPLY = 100;

    uint256 private _nextTokenId = 1;
    string private _metadataURI;

    mapping(address account => bool claimed) private _claimed;

    event Claimed(address indexed account, uint256 indexed tokenId);

    error AlreadyClaimed();
    error EmptyMetadataURI();
    error MaxSupplyReached();
    error Soulbound();

    constructor(string memory metadataURI_) ERC721("Toss & Turn First Steps Badge", "TTFS") {
        if (bytes(metadataURI_).length == 0) {
            revert EmptyMetadataURI();
        }

        _metadataURI = metadataURI_;
    }

    /// @notice Claim one First Steps badge for the caller.
    /// @return tokenId The minted badge token id.
    function claim() external returns (uint256 tokenId) {
        if (_claimed[msg.sender]) {
            revert AlreadyClaimed();
        }

        tokenId = _nextTokenId;

        if (tokenId > MAX_SUPPLY) {
            revert MaxSupplyReached();
        }

        _claimed[msg.sender] = true;
        _nextTokenId = tokenId + 1;

        _safeMint(msg.sender, tokenId);

        emit Claimed(msg.sender, tokenId);
    }

    function hasClaimed(address account) external view returns (bool) {
        return _claimed[account];
    }

    function metadataURI() external view returns (string memory) {
        return _metadataURI;
    }

    function nextTokenId() external view returns (uint256) {
        return _nextTokenId;
    }

    function remainingSupply() external view returns (uint256) {
        return MAX_SUPPLY - totalSupply();
    }

    function totalSupply() public view returns (uint256) {
        return _nextTokenId - 1;
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        ownerOf(tokenId);
        return _metadataURI;
    }

    function approve(address, uint256) public override {
        revert Soulbound();
    }

    function setApprovalForAll(address, bool) public override {
        revert Soulbound();
    }

    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        address from = _ownerOf(tokenId);

        if (from != address(0) && to != address(0)) {
            revert Soulbound();
        }

        return super._update(to, tokenId, auth);
    }
}
