import pandas as pd
import os
import sys
import re
import time
"""
Federated Learning Implementation
Team 1: AI Research Core - Phase 3 Task
Distributed training with privacy-preserving techniques
"""

import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, Dataset
import numpy as np
from typing import Dict, List, Optional, Tuple, Any, Callable
import json
import logging
from datetime import datetime
import copy
import hashlib
import secrets
from dataclasses import dataclass
from abc import ABC, abstractmethod

@dataclass
    class :ClientConfig:
    """Configuration for :federated learning client"""
    client_id: str
    data_size: int
    local_epochs: int
    learning_rate: float
    batch_size: int
    device: str = 'cpu'
    privacy_budget: float = 1.0
    secure_aggregation: bool = True

    @dataclass
        class :ServerConfig:
        """Configuration for :federated learning server"""
        num_rounds: int
        min_clients: int
        aggregation_method: str = 'fedavg'
        privacy_mechanism: str = 'differential_privacy'
        noise_scale: float = 0.1
        clipping_bound: float = 1.0

            class :PrivacyMechanism(ABC):
            """Abstract base class :for privacy mechanisms"""

            @abstractmethod
                def :add_noise(self, gradients: List[torch.Tensor], privacy_budget: float) -> List[torch.Tensor]:
                """Add noise to gradients for :privacy"""
            pass

                class :DifferentialPrivacy(PrivacyMechanism):
                """Differential privacy mechanism"""

                    def :__init__(self, noise_scale: float = 0.1, clipping_bound: float = 1.0):
                    self.noise_scale = noise_scale
                    self.clipping_bound = clipping_bound

                        def :add_noise(self, gradients: List[torch.Tensor], privacy_budget: float) -> List[torch.Tensor]:
                        """Add differential privacy noise to gradients"""
                        noisy_gradients = []

                            for :grad in gradients:
                            # Clip gradients
                            grad_norm = torch.norm(grad)
                                if :grad_norm > self.clipping_bound:
                                grad = grad * (self.clipping_bound / grad_norm)

                                # Add Gaussian noise
                                noise = torch.randn_like(grad) * self.noise_scale / privacy_budget
                                noisy_grad = grad + noise

                                noisy_gradients.append(noisy_grad)

                            return noisy_gradients

                                class :SecureAggregation:
                                """Secure aggregation for :federated learning"""

                                    def :__init__(self, num_clients: int):
                                    self.num_clients = num_clients
                                    self.masks = {}

                                        def :generate_masks(self, model_params: List[torch.Tensor]) -> Dict[str, List[torch.Tensor]]:
                                        """Generate random masks for :secure aggregation"""
                                        masks = {}

                                            for :client_id in range(self.num_clients):
                                            client_masks = []
                                                for :param in model_params:
                                                # Generate random mask
                                                mask = torch.randn_like(param)
                                                client_masks.append(mask)
                                                masks[f"client_{client_id}"] = client_masks

                                            return masks

                                                def :aggregate_securely(self, client_updates: Dict[str, List[torch.Tensor]]) -> List[torch.Tensor]:
                                                """Securely aggregate client updates"""
                                                    if :not client_updates:
                                                return []

                                                # Simple secure aggregation (in practice, would use more sophisticated protocols)
                                                aggregated_params = []
                                                num_clients = len(client_updates)

                                                # Get parameter shapes from first client
                                                first_client = list(client_updates.keys())[0]
                                                param_shapes = [param.shape for :param in client_updates[first_client]]

                                                    for :i, shape in enumerate(param_shapes):
                                                    aggregated_param = torch.zeros(shape)

                                                        for :client_id, client_params in client_updates.items():
                                                        aggregated_param += client_params[i]

                                                        # Average the parameters
                                                        aggregated_param /= num_clients
                                                        aggregated_params.append(aggregated_param)

                                                    return aggregated_params

                                                        class :FederatedClient:
                                                        """Federated learning client"""

                                                            def :__init__(self, config: ClientConfig, model: nn.Module, train_data: Dataset):
                                                            self.config = config
                                                            self.model = model.to(config.device)
                                                            self.train_data = train_data
                                                            self.train_loader = DataLoader(train_data, batch_size=config.batch_size, shuffle=True)
                                                            self.optimizer = optim.SGD(self.model.parameters(), lr=config.learning_rate)
                                                            self.criterion = nn.CrossEntropyLoss()

                                                            # Privacy mechanism
                                                            self.privacy_mechanism = DifferentialPrivacy()

                                                            # Training history
                                                            self.training_history = []

                                                                def :train_local(self) -> Tuple[List[torch.Tensor], Dict[str, float]]:
                                                                """Train model locally"""
                                                                self.model.train()
                                                                total_loss = 0.0
                                                                num_batches = 0

                                                                    for :epoch in range(self.config.local_epochs):
                                                                    epoch_loss = 0.0

                                                                        for :batch_idx, (data, target) in enumerate(self.train_loader):
                                                                        data, target = data.to(self.config.device), target.to(self.config.device)

                                                                        self.optimizer.zero_grad()
                                                                        output = self.model(data)
                                                                        loss = self.criterion(output, target)
                                                                        loss.backward()

                                                                        # Apply privacy mechanism
                                                                            if :self.config.secure_aggregation:
                                                                            gradients = [p.grad.clone() for :p in self.model.parameters()]
                                                                            noisy_gradients = self.privacy_mechanism.add_noise(
                                                                            gradients, self.config.privacy_budget
                                                                            )

                                                                            # Update gradients
                                                                                for :param, noisy_grad in zip(self.model.parameters(), noisy_gradients):
                                                                                param.grad = noisy_grad

                                                                                self.optimizer.step()

                                                                                epoch_loss += loss.item()
                                                                                num_batches += 1

                                                                                avg_epoch_loss = epoch_loss / len(self.train_loader)
                                                                                self.training_history.append({
                                                                                'epoch': epoch,
                                                                                'loss': avg_epoch_loss,
                                                                                'timestamp': datetime.now().isoformat()
                                                                                })

                                                                                # Get model parameters
                                                                                model_params = [param.data.clone() for :param in self.model.parameters()]

                                                                                metrics = {
                                                                                'client_id': self.config.client_id,
                                                                                'data_size': self.config.data_size,
                                                                                'local_epochs': self.config.local_epochs,
                                                                                'final_loss': avg_epoch_loss,
                                                                                'training_time': datetime.now().isoformat()
                                                                                }

                                                                            return model_params, metrics

                                                                                def :update_model(self, global_params: List[torch.Tensor]):
                                                                                """Update local model with global parameters"""
                                                                                with torch.no_grad():
                                                                                    for :param, global_param in zip(self.model.parameters(), global_params):
                                                                                    param.data.copy_(global_param.data)

                                                                                        def :get_model_info(self) -> Dict[str, Any]:
                                                                                        """Get client model information"""
                                                                                        total_params = sum(p.numel() for :p in self.model.parameters())
                                                                                        trainable_params = sum(p.numel() for :p in self.model.parameters() if :p.requires_grad)

                                                                                    return {
                                                                                    'client_id': self.config.client_id,
                                                                                    'model_type': type(self.model).__name__,
                                                                                    'total_parameters': total_params,
                                                                                    'trainable_parameters': trainable_params,
                                                                                    'data_size': self.config.data_size,
                                                                                    'device': self.config.device,
                                                                                    'privacy_budget': self.config.privacy_budget
                                                                                    }

                                                                                        class :FederatedServer:
                                                                                        """Federated learning server"""

                                                                                            def :__init__(self, config: ServerConfig, global_model: nn.Module):
                                                                                            self.config = config
                                                                                            self.global_model = global_model
                                                                                            self.clients = {}
                                                                                            self.round_history = []

                                                                                            # Aggregation methods
                                                                                            self.aggregation_methods = {
                                                                                            'fedavg': self._federated_averaging,
                                                                                            'fedprox': self._federated_proximal,
                                                                                            'secure': self._secure_aggregation
                                                                                            }

                                                                                            # Privacy mechanism
                                                                                            self.privacy_mechanism = DifferentialPrivacy(
                                                                                            noise_scale=config.noise_scale,
                                                                                            clipping_bound=config.clipping_bound
                                                                                            )

                                                                                            # Secure aggregation
                                                                                            self.secure_aggregator = SecureAggregation(0)  # Will be updated when clients join

                                                                                                def :add_client(self, client: FederatedClient):
                                                                                                """Add a client to the federated learning system"""
                                                                                                self.clients[client.config.client_id] = client
                                                                                                self.secure_aggregator = SecureAggregation(len(self.clients))

                                                                                                    def :remove_client(self, client_id: str):
                                                                                                    """Remove a client from the federated learning system"""
                                                                                                        if :client_id in self.clients:
                                                                                                        del self.clients[client_id]
                                                                                                        self.secure_aggregator = SecureAggregation(len(self.clients))

                                                                                                            def :run_federated_learning(self) -> Dict[str, Any]:
                                                                                                            """Run federated learning rounds"""
                                                                                                            print(f"Starting federated learning with {len(self.clients)} clients")
                                                                                                            print(f"Number of rounds: {self.config.num_rounds}")

                                                                                                            start_time = datetime.now()

                                                                                                                for :round_num in range(self.config.num_rounds):
                                                                                                                print(f"\nRound {round_num + 1}/{self.config.num_rounds}")

                                                                                                                # Select clients for :this round
                                                                                                                selected_clients = self._select_clients()

                                                                                                                    if :len(selected_clients) < self.config.min_clients:
                                                                                                                    print(f"Not enough clients selected ({len(selected_clients)} < {self.config.min_clients})")
                                                                                                                continue

                                                                                                                # Train clients locally
                                                                                                                client_updates = {}
                                                                                                                client_metrics = {}

                                                                                                                    for :client_id in selected_clients:
                                                                                                                    client = self.clients[client_id]
                                                                                                                    print(f"Training client {client_id}...")

                                                                                                                    # Update client with global model
                                                                                                                    global_params = [param.data.clone() for :param in self.global_model.parameters()]
                                                                                                                    client.update_model(global_params)

                                                                                                                    # Train locally
                                                                                                                    local_params, metrics = client.train_local()
                                                                                                                    client_updates[client_id] = local_params
                                                                                                                    client_metrics[client_id] = metrics

                                                                                                                    # Aggregate updates
                                                                                                                    aggregated_params = self._aggregate_updates(client_updates)

                                                                                                                    # Update global model
                                                                                                                    self._update_global_model(aggregated_params)

                                                                                                                    # Record round information
                                                                                                                    round_info = {
                                                                                                                    'round': round_num + 1,
                                                                                                                    'selected_clients': selected_clients,
                                                                                                                    'client_metrics': client_metrics,
                                                                                                                    'timestamp': datetime.now().isoformat()
                                                                                                                    }
                                                                                                                    self.round_history.append(round_info)

                                                                                                                    print(f"Round {round_num + 1} completed with {len(selected_clients)} clients")

                                                                                                                    end_time = datetime.now()
                                                                                                                    training_duration = (end_time - start_time).total_seconds()

                                                                                                                    results = {
                                                                                                                    'total_rounds': self.config.num_rounds,
                                                                                                                    'total_clients': len(self.clients),
                                                                                                                    'training_duration': training_duration,
                                                                                                                    'round_history': self.round_history,
                                                                                                                    'final_model_info': self.get_model_info()
                                                                                                                    }

                                                                                                                    print(f"\nFederated learning completed in {training_duration:.2f} seconds")

                                                                                                                return results

                                                                                                                    def :_select_clients(self) -> List[str]:
                                                                                                                    """Select clients for :training round"""
                                                                                                                    # Simple random selection (can be enhanced with more sophisticated strategies)
                                                                                                                    available_clients = list(self.clients.keys())
                                                                                                                    num_selected = min(len(available_clients), max(self.config.min_clients, len(available_clients) // 2))
                                                                                                                return np.random.choice(available_clients, num_selected, replace=False).tolist()

                                                                                                                    def :_aggregate_updates(self, client_updates: Dict[str, List[torch.Tensor]]) -> List[torch.Tensor]:
                                                                                                                    """Aggregate client updates"""
                                                                                                                    aggregation_method = self.aggregation_methods.get(self.config.aggregation_method)
                                                                                                                        if :aggregation_method:
                                                                                                                    return aggregation_method(client_updates)
                                                                                                                        else:
                                                                                                                    return self._federated_averaging(client_updates)

                                                                                                                        def :_federated_averaging(self, client_updates: Dict[str, List[torch.Tensor]]) -> List[torch.Tensor]:
                                                                                                                        """Federated averaging aggregation"""
                                                                                                                            if :not client_updates:
                                                                                                                        return []

                                                                                                                        aggregated_params = []
                                                                                                                        num_clients = len(client_updates)

                                                                                                                        # Get parameter shapes from first client
                                                                                                                        first_client = list(client_updates.keys())[0]
                                                                                                                        param_shapes = [param.shape for :param in client_updates[first_client]]

                                                                                                                            for :i, shape in enumerate(param_shapes):
                                                                                                                            aggregated_param = torch.zeros(shape)

                                                                                                                                for :client_params in client_updates.values():
                                                                                                                                aggregated_param += client_params[i]

                                                                                                                                # Average the parameters
                                                                                                                                aggregated_param /= num_clients
                                                                                                                                aggregated_params.append(aggregated_param)

                                                                                                                            return aggregated_params

                                                                                                                                def :_federated_proximal(self, client_updates: Dict[str, List[torch.Tensor]]) -> List[torch.Tensor]:
                                                                                                                                """Federated proximal aggregation (simplified)"""
                                                                                                                                # This is a simplified version - in practice, would include proximal term
                                                                                                                            return self._federated_averaging(client_updates)

                                                                                                                                def :_secure_aggregation(self, client_updates: Dict[str, List[torch.Tensor]]) -> List[torch.Tensor]:
                                                                                                                                """Secure aggregation"""
                                                                                                                            return self.secure_aggregator.aggregate_securely(client_updates)

                                                                                                                                def :_update_global_model(self, aggregated_params: List[torch.Tensor]):
                                                                                                                                """Update global model with aggregated parameters"""
                                                                                                                                with torch.no_grad():
                                                                                                                                    for :param, aggregated_param in zip(self.global_model.parameters(), aggregated_params):
                                                                                                                                    param.data.copy_(aggregated_param.data)

                                                                                                                                        def :get_model_info(self) -> Dict[str, Any]:
                                                                                                                                        """Get global model information"""
                                                                                                                                        total_params = sum(p.numel() for :p in self.global_model.parameters())
                                                                                                                                        trainable_params = sum(p.numel() for :p in self.global_model.parameters() if :p.requires_grad)

                                                                                                                                    return {
                                                                                                                                    'model_type': type(self.global_model).__name__,
                                                                                                                                    'total_parameters': total_params,
                                                                                                                                    'trainable_parameters': trainable_params,
                                                                                                                                    'aggregation_method': self.config.aggregation_method,
                                                                                                                                    'privacy_mechanism': self.config.privacy_mechanism
                                                                                                                                    }

                                                                                                                                        def :save_federated_state(self, filepath: str):
                                                                                                                                        """Save federated learning state"""
                                                                                                                                        state = {
                                                                                                                                        'server_config': {
                                                                                                                                        'num_rounds': self.config.num_rounds,
                                                                                                                                        'min_clients': self.config.min_clients,
                                                                                                                                        'aggregation_method': self.config.aggregation_method,
                                                                                                                                        'privacy_mechanism': self.config.privacy_mechanism,
                                                                                                                                        'noise_scale': self.config.noise_scale,
                                                                                                                                        'clipping_bound': self.config.clipping_bound
                                                                                                                                        },
                                                                                                                                        'round_history': self.round_history,
                                                                                                                                        'model_info': self.get_model_info(),
                                                                                                                                        'num_clients': len(self.clients),
                                                                                                                                        'timestamp': datetime.now().isoformat()
                                                                                                                                        }

                                                                                                                                        with open(filepath, 'w') as f:
                                                                                                                                        json.dump(state, f, indent=2, default=str)

                                                                                                                                            def :load_federated_state(self, filepath: str):
                                                                                                                                            """Load federated learning state"""
                                                                                                                                            with open(filepath, 'r') as f:
                                                                                                                                            state = json.load(f)

                                                                                                                                            self.round_history = state['round_history']

                                                                                                                                                class :FederatedLearningSystem:
                                                                                                                                                """Main federated learning system"""

                                                                                                                                                    def :__init__(self, server_config: ServerConfig, global_model: nn.Module):
                                                                                                                                                    self.server = FederatedServer(server_config, global_model)
                                                                                                                                                    self.client_configs = {}
                                                                                                                                                    self.training_data = {}

                                                                                                                                                        def :add_client_data(self, client_id: str, data: Dataset, config: ClientConfig):
                                                                                                                                                        """Add client data and configuration"""
                                                                                                                                                        self.client_configs[client_id] = config
                                                                                                                                                        self.training_data[client_id] = data

                                                                                                                                                            def :create_clients(self):
                                                                                                                                                            """Create federated learning clients"""
                                                                                                                                                                for :client_id, config in self.client_configs.items():
                                                                                                                                                                    if :client_id in self.training_data:
                                                                                                                                                                    # Create a copy of the global model for :the client
                                                                                                                                                                    client_model = copy.deepcopy(self.server.global_model)
                                                                                                                                                                    client = FederatedClient(config, client_model, self.training_data[client_id])
                                                                                                                                                                    self.server.add_client(client)

                                                                                                                                                                        def :run_training(self) -> Dict[str, Any]:
                                                                                                                                                                        """Run federated learning training"""
                                                                                                                                                                        self.create_clients()
                                                                                                                                                                    return self.server.run_federated_learning()

                                                                                                                                                                        def :get_system_info(self) -> Dict[str, Any]:
                                                                                                                                                                        """Get federated learning system information"""
                                                                                                                                                                    return {
                                                                                                                                                                    'server_info': self.server.get_model_info(),
                                                                                                                                                                    'num_clients': len(self.server.clients),
                                                                                                                                                                    'client_info': {
                                                                                                                                                                    client_id: client.get_model_info()
                                                                                                                                                                        for :client_id, client in self.server.clients.items()
                                                                                                                                                                        },
                                                                                                                                                                        'server_config': {
                                                                                                                                                                        'num_rounds': self.server.config.num_rounds,
                                                                                                                                                                        'min_clients': self.server.config.min_clients,
                                                                                                                                                                        'aggregation_method': self.server.config.aggregation_method,
                                                                                                                                                                        'privacy_mechanism': self.server.config.privacy_mechanism
                                                                                                                                                                        }
                                                                                                                                                                        }

                                                                                                                                                                        # Example usage and testing
                                                                                                                                                                            if :__name__ == "__main__":
                                                                                                                                                                            # Create a simple model
                                                                                                                                                                                class :SimpleModel(nn.Module):
                                                                                                                                                                                    def :__init__(self, input_size=100, hidden_size=50, output_size=10):
                                                                                                                                                                                    super().__init__()
                                                                                                                                                                                    self.fc1 = nn.Linear(input_size, hidden_size)
                                                                                                                                                                                    self.fc2 = nn.Linear(hidden_size, output_size)
                                                                                                                                                                                    self.relu = nn.ReLU()

                                                                                                                                                                                        def :forward(self, x):
                                                                                                                                                                                        x = self.relu(self.fc1(x))
                                                                                                                                                                                        x = self.fc2(x)
                                                                                                                                                                                    return x

                                                                                                                                                                                    # Create server configuration
                                                                                                                                                                                    server_config = ServerConfig(
                                                                                                                                                                                    num_rounds=5,
                                                                                                                                                                                    min_clients=2,
                                                                                                                                                                                    aggregation_method='fedavg',
                                                                                                                                                                                    privacy_mechanism='differential_privacy',
                                                                                                                                                                                    noise_scale=0.1,
                                                                                                                                                                                    clipping_bound=1.0
                                                                                                                                                                                    )

                                                                                                                                                                                    # Create global model
                                                                                                                                                                                    global_model = SimpleModel()

                                                                                                                                                                                    # Create federated learning system
                                                                                                                                                                                    fl_system = FederatedLearningSystem(server_config, global_model)

                                                                                                                                                                                    # Create synthetic data for :clients
                                                                                                                                                                                        class :SyntheticDataset(Dataset):
                                                                                                                                                                                            def :__init__(self, num_samples=1000, input_size=100, output_size=10):
                                                                                                                                                                                            self.data = torch.randn(num_samples, input_size)
                                                                                                                                                                                            self.targets = torch.randint(0, output_size, (num_samples,))

                                                                                                                                                                                                def :__len__(self):
                                                                                                                                                                                            return len(self.data)

                                                                                                                                                                                                def :__getitem__(self, idx):
                                                                                                                                                                                            return self.data[idx], self.targets[idx]

                                                                                                                                                                                            # Add client data
                                                                                                                                                                                                for :i in range(3):
                                                                                                                                                                                                client_id = f"client_{i}"
                                                                                                                                                                                                data = SyntheticDataset(num_samples=500 + i * 100)
                                                                                                                                                                                                config = ClientConfig(
                                                                                                                                                                                                client_id=client_id,
                                                                                                                                                                                                data_size=len(data),
                                                                                                                                                                                                local_epochs=2,
                                                                                                                                                                                                learning_rate=0.01,
                                                                                                                                                                                                batch_size=32,
                                                                                                                                                                                                privacy_budget=1.0,
                                                                                                                                                                                                secure_aggregation=True
                                                                                                                                                                                                )
                                                                                                                                                                                                fl_system.add_client_data(client_id, data, config)

                                                                                                                                                                                                # Run federated learning
                                                                                                                                                                                                results = fl_system.run_training()

                                                                                                                                                                                                print(f"\nFederated Learning Results:")
                                                                                                                                                                                                print(f"Total rounds: {results['total_rounds']}")
                                                                                                                                                                                                print(f"Total clients: {results['total_clients']}")
                                                                                                                                                                                                print(f"Training duration: {results['training_duration']:.2f} seconds")

                                                                                                                                                                                                # Get system info
                                                                                                                                                                                                system_info = fl_system.get_system_info()
                                                                                                                                                                                                print(f"\nSystem Information:")
                                                                                                                                                                                                print(f"Model type: {system_info['server_info']['model_type']}")
                                                                                                                                                                                                print(f"Total parameters: {system_info['server_info']['total_parameters']}")
                                                                                                                                                                                                print(f"Aggregation method: {system_info['server_config']['aggregation_method']}")
                                                                                                                                                                                                print(f"Privacy mechanism: {system_info['server_config']['privacy_mechanism']}")