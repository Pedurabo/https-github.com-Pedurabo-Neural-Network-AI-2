import numpy as np
import pandas as pd
import os
import re
"""
Transformer-XL Architecture Implementation
Team 1: AI Research Core - Phase 2 Task
Advanced transformer architecture with extended context
"""

import torch
import torch.nn as nn
import torch.nn.functional as F
import math
from typing import Optional, Tuple, List

    class :PositionalEncoding(nn.Module):
    """Positional encoding for :Transformer-XL"""

        def :__init__(self, d_model: int, max_len: int = 5000):
        super().__init__()

        pe = torch.zeros(max_len, d_model)
        position = torch.arange(0, max_len, dtype=torch.float).unsqueeze(1)
        div_term = torch.exp(torch.arange(0, d_model, 2).float() * (-math.log(10000.0) / d_model))

        pe[:, 0::2] = torch.sin(position * div_term)
        pe[:, 1::2] = torch.cos(position * div_term)
        pe = pe.unsqueeze(0).transpose(0, 1)

        self.register_buffer('pe', pe)

            def :forward(self, x: torch.Tensor) -> torch.Tensor:
        return x + self.pe[:x.size(0), :]

            class :RelativePositionalEncoding(nn.Module):
            """Relative positional encoding for :Transformer-XL"""

                def :__init__(self, d_model: int, max_relative_position: int = 32):
                super().__init__()

                self.d_model = d_model
                self.max_relative_position = max_relative_position

                # Relative position embeddings
                self.relative_position_k = nn.Parameter(torch.randn(2 * max_relative_position + 1, d_model))
                self.relative_position_v = nn.Parameter(torch.randn(2 * max_relative_position + 1, d_model))

                # Initialize weights
                nn.init.normal_(self.relative_position_k, std=0.02)
                nn.init.normal_(self.relative_position_v, std=0.02)

                    def :forward(self, length: int, max_length: int) -> Tuple[torch.Tensor, torch.Tensor]:
                    """Generate relative position embeddings"""
                    range_vec = torch.arange(length)
                    range_mat = range_vec.unsqueeze(0).repeat(length, 1)
                    distance_mat = range_mat - range_mat.transpose(0, 1)

                    distance_mat_clipped = torch.clamp(distance_mat, -self.max_relative_position, self.max_relative_position)
                    final_mat = distance_mat_clipped + self.max_relative_position

                    embeddings_k = self.relative_position_k[final_mat]
                    embeddings_v = self.relative_position_v[final_mat]

                return embeddings_k, embeddings_v

                    class :MultiHeadAttention(nn.Module):
                    """Multi-head attention with relative positional encoding"""

                        def :__init__(self, d_model: int, n_heads: int, dropout: float = 0.1):
                        super().__init__()

                        assert d_model % n_heads == 0

                        self.d_model = d_model
                        self.n_heads = n_heads
                        self.d_k = d_model // n_heads

                        # Linear transformations
                        self.w_q = nn.Linear(d_model, d_model)
                        self.w_k = nn.Linear(d_model, d_model)
                        self.w_v = nn.Linear(d_model, d_model)
                        self.w_o = nn.Linear(d_model, d_model)

                        # Relative positional encoding
                        self.relative_position_k = nn.Parameter(torch.randn(2 * 32 + 1, self.d_k))
                        self.relative_position_v = nn.Parameter(torch.randn(2 * 32 + 1, self.d_k))

                        self.dropout = nn.Dropout(dropout)

                        # Initialize weights
                        nn.init.normal_(self.relative_position_k, std=0.02)
                        nn.init.normal_(self.relative_position_v, std=0.02)

                            def :forward(self, query: torch.Tensor, key: torch.Tensor, value: torch.Tensor,
                            mask: Optional[torch.Tensor] = None, mems: Optional[torch.Tensor] = None) -> torch.Tensor:

                            batch_size, seq_len, d_model = query.size()

                            # Linear transformations
                            Q = self.w_q(query).view(batch_size, seq_len, self.n_heads, self.d_k).transpose(1, 2)
                            K = self.w_k(key).view(batch_size, -1, self.n_heads, self.d_k).transpose(1, 2)
                            V = self.w_v(value).view(batch_size, -1, self.n_heads, self.d_k).transpose(1, 2)

                            # Add memory if :provided
                                if :mems is not None:
                                K = torch.cat([mems, K], dim=2)
                                V = torch.cat([mems, V], dim=2)

                                # Compute attention scores
                                scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(self.d_k)

                                # Add relative positional encoding
                                relative_positions = self._get_relative_positions(seq_len, K.size(2))
                                relative_scores = torch.matmul(Q, relative_positions.transpose(-2, -1))
                                scores = scores + relative_scores

                                # Apply mask if :provided
                                    if :mask is not None:
                                    scores = scores.masked_fill(mask == 0, -1e9)

                                    # Apply attention
                                    attention_weights = F.softmax(scores, dim=-1)
                                    attention_weights = self.dropout(attention_weights)

                                    # Apply attention to values
                                    context = torch.matmul(attention_weights, V)

                                    # Reshape and apply output projection
                                    context = context.transpose(1, 2).contiguous().view(batch_size, seq_len, d_model)
                                    output = self.w_o(context)

                                return output

                                    def :_get_relative_positions(self, seq_len: int, total_len: int) -> torch.Tensor:
                                    """Generate relative position embeddings"""
                                    range_vec = torch.arange(seq_len)
                                    range_mat = range_vec.unsqueeze(0).repeat(total_len, 1)
                                    distance_mat = range_mat - range_mat.transpose(0, 1)

                                    distance_mat_clipped = torch.clamp(distance_mat, -32, 32)
                                    final_mat = distance_mat_clipped + 32

                                    embeddings = self.relative_position_k[final_mat]
                                return embeddings.unsqueeze(0).repeat(self.n_heads, 1, 1, 1)

                                    class :PositionwiseFeedForward(nn.Module):
                                    """Position-wise feed-forward network"""

                                        def :__init__(self, d_model: int, d_ff: int, dropout: float = 0.1):
                                        super().__init__()

                                        self.w_1 = nn.Linear(d_model, d_ff)
                                        self.w_2 = nn.Linear(d_ff, d_model)
                                        self.dropout = nn.Dropout(dropout)

                                            def :forward(self, x: torch.Tensor) -> torch.Tensor:
                                        return self.w_2(self.dropout(F.relu(self.w_1(x))))

                                            class :TransformerXLBlock(nn.Module):
                                            """Transformer-XL block with relative positional encoding"""

                                                def :__init__(self, d_model: int, n_heads: int, d_ff: int, dropout: float = 0.1):
                                                super().__init__()

                                                self.attention = MultiHeadAttention(d_model, n_heads, dropout)
                                                self.feed_forward = PositionwiseFeedForward(d_model, d_ff, dropout)

                                                self.layer_norm_1 = nn.LayerNorm(d_model)
                                                self.layer_norm_2 = nn.LayerNorm(d_model)

                                                self.dropout = nn.Dropout(dropout)

                                                    def :forward(self, x: torch.Tensor, mask: Optional[torch.Tensor] = None,
                                                    mems: Optional[torch.Tensor] = None) -> torch.Tensor:

                                                    # Self-attention with residual connection
                                                    attn_output = self.attention(x, x, x, mask, mems)
                                                    x = self.layer_norm_1(x + self.dropout(attn_output))

                                                    # Feed-forward with residual connection
                                                    ff_output = self.feed_forward(x)
                                                    x = self.layer_norm_2(x + self.dropout(ff_output))

                                                return x

                                                    class :TransformerXL(nn.Module):
                                                    """Transformer-XL model with extended context"""

                                                        def :__init__(self, vocab_size: int, d_model: int = 512, n_layers: int = 6, n_heads: int = 8,
                                                        d_ff: int = 2048, max_seq_len: int = 512, mem_len: int = 512,
                                                        dropout: float = 0.1, tie_weights: bool = True):
                                                        super().__init__()

                                                        self.d_model = d_model
                                                        self.n_layers = n_layers
                                                        self.mem_len = mem_len
                                                        self.max_seq_len = max_seq_len

                                                        # Token embeddings
                                                        self.token_embedding = nn.Embedding(vocab_size, d_model)
                                                        self.positional_encoding = PositionalEncoding(d_model, max_seq_len)

                                                        # Transformer blocks
                                                        self.transformer_blocks = nn.ModuleList([
                                                        TransformerXLBlock(d_model, n_heads, d_ff, dropout)
                                                            for :_ in range(n_layers)
                                                            ])

                                                            # Output projection
                                                            self.output_projection = nn.Linear(d_model, vocab_size)

                                                            # Memory for :extended context
                                                            self.memory = None

                                                            # Weight tying
                                                                if :tie_weights:
                                                                self.output_projection.weight = self.token_embedding.weight

                                                                # Initialize weights
                                                                self._init_weights()

                                                                    def :_init_weights(self):
                                                                    """Initialize model weights"""
                                                                        for :module in self.modules():
                                                                            if :isinstance(module, nn.Linear):
                                                                            nn.init.normal_(module.weight, std=0.02)
                                                                                if :module.bias is not None:
                                                                                nn.init.zeros_(module.bias)
                                                                                    elif :isinstance(module, nn.Embedding):
                                                                                    nn.init.normal_(module.weight, std=0.02)
                                                                                        elif :isinstance(module, nn.LayerNorm):
                                                                                        nn.init.ones_(module.weight)
                                                                                        nn.init.zeros_(module.bias)

                                                                                            def :_update_memory(self, hidden_states: torch.Tensor, mems: Optional[List[torch.Tensor]] = None):
                                                                                            """Update memory with current hidden states"""
                                                                                                if :mems is None:
                                                                                                mems = [None] * self.n_layers

                                                                                                new_mems = []
                                                                                                    for :i, (transformer_block, mem) in enumerate(zip(self.transformer_blocks, mems)):
                                                                                                        if :mem is not None:
                                                                                                        # Concatenate memory with current hidden states
                                                                                                        cat = torch.cat([mem, hidden_states], dim=1)
                                                                                                            if :cat.size(1) > self.mem_len:
                                                                                                            cat = cat[:, -self.mem_len:, :]
                                                                                                            new_mems.append(cat)
                                                                                                                else:
                                                                                                                new_mems.append(hidden_states)

                                                                                                                # Update hidden states
                                                                                                                hidden_states = transformer_block(hidden_states, mems=mem)

                                                                                                            return hidden_states, new_mems

                                                                                                                def :forward(self, input_ids: torch.Tensor, attention_mask: Optional[torch.Tensor] = None,
                                                                                                                mems: Optional[List[torch.Tensor]] = None) -> Tuple[torch.Tensor, List[torch.Tensor]]:

                                                                                                                batch_size, seq_len = input_ids.size()

                                                                                                                # Token embeddings
                                                                                                                token_embeddings = self.token_embedding(input_ids)

                                                                                                                # Positional encoding
                                                                                                                positional_embeddings = self.positional_encoding(token_embeddings.transpose(0, 1)).transpose(0, 1)

                                                                                                                # Combined embeddings
                                                                                                                hidden_states = token_embeddings + positional_embeddings

                                                                                                                # Create attention mask if :not provided
                                                                                                                    if :attention_mask is None:
                                                                                                                    attention_mask = torch.ones(batch_size, seq_len, device=input_ids.device)

                                                                                                                    # Apply transformer blocks with memory
                                                                                                                    hidden_states, new_mems = self._update_memory(hidden_states, mems)

                                                                                                                    # Output projection
                                                                                                                    logits = self.output_projection(hidden_states)

                                                                                                                return logits, new_mems

                                                                                                                    def :generate(self, input_ids: torch.Tensor, max_length: int = 100, temperature: float = 1.0,
                                                                                                                    top_k: int = 50, top_p: float = 0.9, mems: Optional[List[torch.Tensor]] = None) -> torch.Tensor:
                                                                                                                    """Generate text using the model"""

                                                                                                                    self.eval()
                                                                                                                    generated = input_ids.clone()

                                                                                                                    with torch.no_grad():
                                                                                                                        for :_ in range(max_length):
                                                                                                                        # Get model predictions
                                                                                                                        logits, new_mems = self.forward(generated, mems=mems)

                                                                                                                        # Get next token probabilities
                                                                                                                        next_token_logits = logits[:, -1, :] / temperature

                                                                                                                        # Apply top-k filtering
                                                                                                                            if :top_k > 0:
                                                                                                                            top_k_logits, top_k_indices = torch.topk(next_token_logits, top_k)
                                                                                                                            next_token_logits = torch.full_like(next_token_logits, -float('inf'))
                                                                                                                            next_token_logits.scatter_(1, top_k_indices, top_k_logits)

                                                                                                                            # Apply top-p (nucleus) filtering
                                                                                                                                if :top_p < 1.0:
                                                                                                                                sorted_logits, sorted_indices = torch.sort(next_token_logits, descending=True)
                                                                                                                                cumulative_probs = torch.cumsum(F.softmax(sorted_logits, dim=-1), dim=-1)
                                                                                                                                sorted_indices_to_remove = cumulative_probs > top_p
                                                                                                                                sorted_indices_to_remove[..., 1:] = sorted_indices_to_remove[..., :-1].clone()
                                                                                                                                sorted_indices_to_remove[..., 0] = 0
                                                                                                                                indices_to_remove = sorted_indices_to_remove.scatter(1, sorted_indices, sorted_indices_to_remove)
                                                                                                                                next_token_logits[indices_to_remove] = -float('inf')

                                                                                                                                # Sample next token
                                                                                                                                probs = F.softmax(next_token_logits, dim=-1)
                                                                                                                                next_token = torch.multinomial(probs, num_samples=1)

                                                                                                                                # Append to generated sequence
                                                                                                                                generated = torch.cat([generated, next_token], dim=1)

                                                                                                                                # Update memory
                                                                                                                                mems = new_mems

                                                                                                                            return generated

                                                                                                                                def :get_model_info(self) -> dict:
                                                                                                                                """Get model information and statistics"""
                                                                                                                                total_params = sum(p.numel() for :p in self.parameters())
                                                                                                                                trainable_params = sum(p.numel() for :p in self.parameters() if :p.requires_grad)

                                                                                                                            return {
                                                                                                                            'model_type': 'Transformer-XL',
                                                                                                                            'vocab_size': self.token_embedding.num_embeddings,
                                                                                                                            'd_model': self.d_model,
                                                                                                                            'n_layers': self.n_layers,
                                                                                                                            'n_heads': self.transformer_blocks[0].attention.n_heads,
                                                                                                                            'd_ff': self.transformer_blocks[0].feed_forward.w_1.out_features,
                                                                                                                            'max_seq_len': self.max_seq_len,
                                                                                                                            'mem_len': self.mem_len,
                                                                                                                            'total_parameters': total_params,
                                                                                                                            'trainable_parameters': trainable_params,
                                                                                                                            'model_size_mb': total_params * 4 / (1024 * 1024)  # Assuming float32
                                                                                                                            }

                                                                                                                            # Example usage and testing
                                                                                                                                if :__name__ == "__main__":
                                                                                                                                # Create model
                                                                                                                                model = TransformerXL(
                                                                                                                                vocab_size=50000,
                                                                                                                                d_model=512,
                                                                                                                                n_layers=6,
                                                                                                                                n_heads=8,
                                                                                                                                d_ff=2048,
                                                                                                                                max_seq_len=512,
                                                                                                                                mem_len=512
                                                                                                                                )

                                                                                                                                # Get model info
                                                                                                                                model_info = model.get_model_info()
                                                                                                                                print("Transformer-XL Model Info:")
                                                                                                                                    for :key, value in model_info.items():
                                                                                                                                    print(f"  {key}: {value}")

                                                                                                                                    # Test forward pass
                                                                                                                                    batch_size, seq_len = 2, 128
                                                                                                                                    input_ids = torch.randint(0, 50000, (batch_size, seq_len))

                                                                                                                                    logits, mems = model(input_ids)
                                                                                                                                    print(f"\nOutput shape: {logits.shape}")
                                                                                                                                    print(f"Memory length: {len(mems)}")

                                                                                                                                    # Test generation
                                                                                                                                    generated = model.generate(input_ids[:, :10], max_length=20)
                                                                                                                                    print(f"\nGenerated shape: {generated.shape}")