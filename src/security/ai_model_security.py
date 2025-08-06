import pandas as pd
import os
import sys
import re
import time
"""
AI Model Security Assessment
Team 4: Vulnerability Research - Phase 3 Task
Adversarial attacks, model robustness, and security testing
"""

import torch
import torch.nn as nn
import torch.nn.functional as F
import numpy as np
from typing import Dict, List, Optional, Tuple, Any, Callable
import json
import logging
from datetime import datetime
import copy
from dataclasses import dataclass
from abc import ABC, abstractmethod

@dataclass
    class :AttackResult:
    """Result of an adversarial attack"""
    attack_type: str
    success_rate: float
    perturbation_norm: float
    original_accuracy: float
    attacked_accuracy: float
    samples_tested: int
    successful_attacks: int
    execution_time: float
    timestamp: str

    @dataclass
        class :SecurityReport:
        """Security assessment report"""
        model_name: str
        assessment_date: str
        overall_robustness_score: float
        attack_results: List[AttackResult]
        vulnerabilities: List[str]
        recommendations: List[str]
        security_level: str

            class :AdversarialAttack(ABC):
            """Abstract base class :for adversarial attacks"""

                def :__init__(self, model: nn.Module, device: str = 'cpu'):
                self.model = model
                self.device = device
                self.model.eval()

                @abstractmethod
                    def :generate_perturbation(self, x: torch.Tensor, y: torch.Tensor, **kwargs) -> torch.Tensor:
                    """Generate adversarial perturbation"""
                pass

                    def :attack(self, x: torch.Tensor, y: torch.Tensor, **kwargs) -> Tuple[torch.Tensor, bool]:
                    """Perform adversarial attack"""
                    perturbation = self.generate_perturbation(x, y, **kwargs)
                    adversarial_x = x + perturbation

                    # Ensure adversarial examples are within valid range
                    adversarial_x = torch.clamp(adversarial_x, 0, 1)

                    # Check if :attack was successful
                    with torch.no_grad():
                    original_pred = self.model(x).argmax(dim=1)
                    adversarial_pred = self.model(adversarial_x).argmax(dim=1)

                    success = (adversarial_pred != y).any()

                return adversarial_x, success

                    class :FastGradientSignMethod(AdversarialAttack):
                    """Fast Gradient Sign Method (FGSM) attack"""

                        def :__init__(self, model: nn.Module, device: str = 'cpu', epsilon: float = 0.1):
                        super().__init__(model, device)
                        self.epsilon = epsilon

                            def :generate_perturbation(self, x: torch.Tensor, y: torch.Tensor, **kwargs) -> torch.Tensor:
                            """Generate FGSM perturbation"""
                            x.requires_grad_(True)

                            # Forward pass
                            output = self.model(x)
                            loss = F.cross_entropy(output, y)

                            # Backward pass
                            loss.backward()

                            # Generate perturbation
                            perturbation = self.epsilon * torch.sign(x.grad)

                        return perturbation

                            class :ProjectedGradientDescent(AdversarialAttack):
                            """Projected Gradient Descent (PGD) attack"""

                                def :__init__(self, model: nn.Module, device: str = 'cpu', epsilon: float = 0.1,
                                alpha: float = 0.01, num_steps: int = 10):
                                super().__init__(model, device)
                                self.epsilon = epsilon
                                self.alpha = alpha
                                self.num_steps = num_steps

                                    def :generate_perturbation(self, x: torch.Tensor, y: torch.Tensor, **kwargs) -> torch.Tensor:
                                    """Generate PGD perturbation"""
                                    x_adv = x.clone()

                                    # Initialize perturbation randomly
                                    perturbation = torch.randn_like(x) * self.epsilon * 0.1

                                        for :step in range(self.num_steps):
                                        x_adv.requires_grad_(True)

                                        # Forward pass
                                        output = self.model(x_adv)
                                        loss = F.cross_entropy(output, y)

                                        # Backward pass
                                        loss.backward()

                                        # Update perturbation
                                        perturbation = perturbation + self.alpha * torch.sign(x_adv.grad)

                                        # Project to epsilon ball
                                        perturbation = torch.clamp(perturbation, -self.epsilon, self.epsilon)

                                        # Update adversarial example
                                        x_adv = x + perturbation
                                        x_adv = torch.clamp(x_adv, 0, 1)

                                    return perturbation

                                        class :CarliniWagnerAttack(AdversarialAttack):
                                        """Carlini & Wagner (C&W) attack"""

                                            def :__init__(self, model: nn.Module, device: str = 'cpu', c: float = 1.0,
                                            num_steps: int = 100, lr: float = 0.01):
                                            super().__init__(model, device)
                                            self.c = c
                                            self.num_steps = num_steps
                                            self.lr = lr

                                                def :generate_perturbation(self, x: torch.Tensor, y: torch.Tensor, **kwargs) -> torch.Tensor:
                                                """Generate C&W perturbation"""
                                                batch_size = x.size(0)

                                                # Initialize perturbation
                                                perturbation = torch.zeros_like(x, requires_grad=True)
                                                optimizer = torch.optim.Adam([perturbation], lr=self.lr)

                                                    for :step in range(self.num_steps):
                                                    x_adv = x + perturbation
                                                    x_adv = torch.clamp(x_adv, 0, 1)

                                                    # Forward pass
                                                    output = self.model(x_adv)

                                                    # C&W loss
                                                    target_logit = output[torch.arange(batch_size), y]
                                                    other_logits = output.clone()
                                                    other_logits[torch.arange(batch_size), y] = float('-inf')
                                                    max_other_logit = torch.max(other_logits, dim=1)[0]

                                                    cw_loss = torch.clamp(max_other_logit - target_logit + 50, min=0)
                                                    norm_loss = torch.norm(perturbation.view(batch_size, -1), dim=1)

                                                    total_loss = torch.mean(norm_loss + self.c * cw_loss)

                                                    # Backward pass
                                                    optimizer.zero_grad()
                                                    total_loss.backward()
                                                    optimizer.step()

                                                return perturbation.detach()

                                                    class :DeepFoolAttack(AdversarialAttack):
                                                    """DeepFool attack"""

                                                        def :__init__(self, model: nn.Module, device: str = 'cpu', max_iter: int = 50,
                                                        overshoot: float = 0.02):
                                                        super().__init__(model, device)
                                                        self.max_iter = max_iter
                                                        self.overshoot = overshoot

                                                            def :generate_perturbation(self, x: torch.Tensor, y: torch.Tensor, **kwargs) -> torch.Tensor:
                                                            """Generate DeepFool perturbation"""
                                                            batch_size = x.size(0)
                                                            perturbation = torch.zeros_like(x)

                                                                for :i in range(batch_size):
                                                                x_i = x[i:i+1]
                                                                y_i = y[i:i+1]

                                                                x_adv = x_i.clone()
                                                                x_adv.requires_grad_(True)

                                                                    for :iter in range(self.max_iter):
                                                                    # Forward pass
                                                                    output = self.model(x_adv)

                                                                    # Check if :already misclassified
                                                                    pred = output.argmax(dim=1)
                                                                        if :pred != y_i:
                                                                    break

                                                                    # Compute gradients
                                                                    loss = F.cross_entropy(output, y_i)
                                                                    loss.backward()

                                                                    # Find closest decision boundary
                                                                    gradients = x_adv.grad.clone()

                                                                    # Compute perturbation
                                                                    with torch.no_grad():
                                                                    output = self.model(x_adv)
                                                                    logits = output.squeeze()

                                                                    # Find the closest class
                                                                    :logits[y_i] = float('-inf')
                                                                    closest_class = logits.argmax()

                                                                    # Compute perturbation to decision boundary
                                                                    w = gradients.squeeze()
                                                                    f = logits[y_i] - logits[closest_class]

                                                                        if :torch.abs(f) < 1e-6:
                                                                    break

                                                                    r = (f / (torch.norm(w) ** 2 + 1e-8)) * w
                                                                    r = r.unsqueeze(0)

                                                                    # Update adversarial example
                                                                    x_adv = x_adv + r
                                                                    x_adv = torch.clamp(x_adv, 0, 1)

                                                                    perturbation[i] = x_adv - x_i

                                                                return perturbation

                                                                    class :ModelRobustnessEvaluator:
                                                                    """Evaluate model robustness against adversarial attacks"""

                                                                        def :__init__(self, model: nn.Module, device: str = 'cpu'):
                                                                        self.model = model
                                                                        self.device = device
                                                                        self.attacks = {}
                                                                        self.evaluation_results = []

                                                                            def :add_attack(self, name: str, attack: AdversarialAttack):
                                                                            """Add an adversarial attack"""
                                                                            self.attacks[name] = attack

                                                                                def :evaluate_robustness(self, test_loader: torch.utils.data.DataLoader,
                                                                                attacks: List[str] = None) -> SecurityReport:
                                                                                """Evaluate model robustness"""
                                                                                    if :attacks is None:
                                                                                    attacks = list(self.attacks.keys())

                                                                                    attack_results = []
                                                                                    total_samples = 0
                                                                                    original_correct = 0

                                                                                    # Evaluate original accuracy
                                                                                    self.model.eval()
                                                                                    with torch.no_grad():
                                                                                        for :x, y in test_loader:
                                                                                        x, y = x.to(self.device), y.to(self.device)
                                                                                        output = self.model(x)
                                                                                        pred = output.argmax(dim=1)
                                                                                        original_correct += (pred == y).sum().item()
                                                                                        total_samples += y.size(0)

                                                                                        original_accuracy = original_correct / total_samples

                                                                                        # Evaluate each attack
                                                                                            for :attack_name in attacks:
                                                                                                if :attack_name not in self.attacks:
                                                                                            continue

                                                                                            print(f"Evaluating {attack_name} attack...")
                                                                                            attack = self.attacks[attack_name]

                                                                                            start_time = datetime.now()
                                                                                            successful_attacks = 0
                                                                                            total_perturbation_norm = 0

                                                                                                for :x, y in test_loader:
                                                                                                x, y = x.to(self.device), y.to(self.device)

                                                                                                # Generate adversarial examples
                                                                                                adversarial_x, success = attack.attack(x, y)

                                                                                                    if :success:
                                                                                                    successful_attacks += 1

                                                                                                    # Compute perturbation norm
                                                                                                    perturbation = adversarial_x - x
                                                                                                    perturbation_norm = torch.norm(perturbation.view(perturbation.size(0), -1), dim=1).mean()
                                                                                                    total_perturbation_norm += perturbation_norm.item()

                                                                                                    end_time = datetime.now()
                                                                                                    execution_time = (end_time - start_time).total_seconds()

                                                                                                    # Calculate metrics
                                                                                                    success_rate = successful_attacks / len(test_loader)
                                                                                                    avg_perturbation_norm = total_perturbation_norm / len(test_loader)
                                                                                                    attacked_accuracy = original_accuracy * (1 - success_rate)

                                                                                                    # Create attack result
                                                                                                    result = AttackResult(
                                                                                                    attack_type=attack_name,
                                                                                                    success_rate=success_rate,
                                                                                                    perturbation_norm=avg_perturbation_norm,
                                                                                                    original_accuracy=original_accuracy,
                                                                                                    attacked_accuracy=attacked_accuracy,
                                                                                                    samples_tested=total_samples,
                                                                                                    successful_attacks=successful_attacks,
                                                                                                    execution_time=execution_time,
                                                                                                    timestamp=datetime.now().isoformat()
                                                                                                    )

                                                                                                    attack_results.append(result)
                                                                                                    print(f"{attack_name}: Success rate = {success_rate:.4f}, "
                                                                                                    f"Perturbation norm = {avg_perturbation_norm:.4f}")

                                                                                                    # Generate security report
                                                                                                    report = self._generate_security_report(attack_results, original_accuracy)

                                                                                                return report

                                                                                                    def :_generate_security_report(self, attack_results: List[AttackResult],
                                                                                                    original_accuracy: float) -> SecurityReport:
                                                                                                    """Generate comprehensive security report"""
                                                                                                    # Calculate overall robustness score
                                                                                                        if :attack_results:
                                                                                                        avg_success_rate = np.mean([r.success_rate for :r in attack_results])
                                                                                                        robustness_score = 1.0 - avg_success_rate
                                                                                                            else:
                                                                                                            robustness_score = 1.0

                                                                                                            # Identify vulnerabilities
                                                                                                            vulnerabilities = []
                                                                                                                if :robustness_score < 0.5:
                                                                                                                vulnerabilities.append("High vulnerability to adversarial attacks")
                                                                                                                    if :robustness_score < 0.7:
                                                                                                                    vulnerabilities.append("Moderate vulnerability to adversarial attacks")

                                                                                                                        for :result in attack_results:
                                                                                                                            if :result.success_rate > 0.8:
                                                                                                                            vulnerabilities.append(f"Very vulnerable to {result.attack_type}")
                                                                                                                                elif :result.success_rate > 0.5:
                                                                                                                                vulnerabilities.append(f"Vulnerable to {result.attack_type}")

                                                                                                                                # Generate recommendations
                                                                                                                                recommendations = []
                                                                                                                                    if :robustness_score < 0.7:
                                                                                                                                    recommendations.append("Implement adversarial training")
                                                                                                                                    recommendations.append("Use defensive distillation")
                                                                                                                                    recommendations.append("Add input preprocessing defenses")

                                                                                                                                        if :any(r.success_rate > 0.5 for :r in attack_results):
                                                                                                                                        recommendations.append("Increase model robustness through regularization")
                                                                                                                                        recommendations.append("Consider ensemble methods for :defense")

                                                                                                                                        # Determine security level
                                                                                                                                            if :robustness_score >= 0.9:
                                                                                                                                            security_level = "High"
                                                                                                                                                elif :robustness_score >= 0.7:
                                                                                                                                                security_level = "Medium"
                                                                                                                                                    elif :robustness_score >= 0.5:
                                                                                                                                                    security_level = "Low"
                                                                                                                                                        else:
                                                                                                                                                        security_level = "Critical"

                                                                                                                                                    return SecurityReport(
                                                                                                                                                    model_name=type(self.model).__name__,
                                                                                                                                                    assessment_date=datetime.now().isoformat(),
                                                                                                                                                    overall_robustness_score=robustness_score,
                                                                                                                                                    attack_results=attack_results,
                                                                                                                                                    vulnerabilities=vulnerabilities,
                                                                                                                                                    recommendations=recommendations,
                                                                                                                                                    security_level=security_level
                                                                                                                                                    )

                                                                                                                                                        class :AdversarialDefense:
                                                                                                                                                        """Adversarial defense mechanisms"""

                                                                                                                                                            def :__init__(self, model: nn.Module, device: str = 'cpu'):
                                                                                                                                                            self.model = model
                                                                                                                                                            self.device = device

                                                                                                                                                                def :adversarial_training(self, train_loader: torch.utils.data.DataLoader,
                                                                                                                                                                attack: AdversarialAttack, epochs: int = 10,
                                                                                                                                                                alpha: float = 0.5) -> nn.Module:
                                                                                                                                                                """Adversarial training defense"""
                                                                                                                                                                print("Starting adversarial training...")

                                                                                                                                                                optimizer = torch.optim.Adam(self.model.parameters(), lr=0.001)
                                                                                                                                                                criterion = nn.CrossEntropyLoss()

                                                                                                                                                                    for :epoch in range(epochs):
                                                                                                                                                                    self.model.train()
                                                                                                                                                                    total_loss = 0.0
                                                                                                                                                                    num_batches = 0

                                                                                                                                                                        for :x, y in train_loader:
                                                                                                                                                                        x, y = x.to(self.device), y.to(self.device)

                                                                                                                                                                        # Generate adversarial examples
                                                                                                                                                                        adversarial_x, _ = attack.attack(x, y)

                                                                                                                                                                        # Combine clean and adversarial data
                                                                                                                                                                        combined_x = torch.cat([x, adversarial_x], dim=0)
                                                                                                                                                                        combined_y = torch.cat([y, y], dim=0)

                                                                                                                                                                        # Forward pass
                                                                                                                                                                        output = self.model(combined_x)
                                                                                                                                                                        loss = criterion(output, combined_y)

                                                                                                                                                                        # Backward pass
                                                                                                                                                                        optimizer.zero_grad()
                                                                                                                                                                        loss.backward()
                                                                                                                                                                        optimizer.step()

                                                                                                                                                                        total_loss += loss.item()
                                                                                                                                                                        num_batches += 1

                                                                                                                                                                        avg_loss = total_loss / num_batches
                                                                                                                                                                        print(f"Epoch {epoch + 1}/{epochs}: Loss = {avg_loss:.4f}")

                                                                                                                                                                    return self.model

                                                                                                                                                                        def :defensive_distillation(self, temperature: float = 10.0) -> nn.Module:
                                                                                                                                                                        """Defensive distillation"""
                                                                                                                                                                        print("Applying defensive distillation...")

                                                                                                                                                                        # Create a copy of the model for :distillation
                                                                                                                                                                        distilled_model = copy.deepcopy(self.model)

                                                                                                                                                                        # Apply temperature scaling to logits
                                                                                                                                                                            def :forward_with_temperature(x):
                                                                                                                                                                            logits = self.model(x)
                                                                                                                                                                        return logits / temperature

                                                                                                                                                                        # Update the distilled model's forward pass
                                                                                                                                                                        distilled_model.forward = forward_with_temperature

                                                                                                                                                                    return distilled_model

                                                                                                                                                                        def :input_preprocessing(self, x: torch.Tensor, method: str = 'bit_depth_reduction') -> torch.Tensor:
                                                                                                                                                                        """Input preprocessing defenses"""
                                                                                                                                                                            if :method == 'bit_depth_reduction':
                                                                                                                                                                            # Reduce bit depth
                                                                                                                                                                            x = torch.round(x * 255) / 255
                                                                                                                                                                                elif :method == 'spatial_smoothing':
                                                                                                                                                                                # Apply spatial smoothing
                                                                                                                                                                                kernel = torch.ones(1, 1, 3, 3) / 9
                                                                                                                                                                                x = F.conv2d(x, kernel, padding=1)
                                                                                                                                                                                    elif :method == 'feature_squeezing':
                                                                                                                                                                                    # Feature squeezing
                                                                                                                                                                                    x = torch.clamp(x, 0, 1)

                                                                                                                                                                                return x

                                                                                                                                                                                    class :AISecurityAssessment:
                                                                                                                                                                                    """Main AI security assessment system"""

                                                                                                                                                                                        def :__init__(self, model: nn.Module, device: str = 'cpu'):
                                                                                                                                                                                        self.model = model
                                                                                                                                                                                        self.device = device
                                                                                                                                                                                        self.evaluator = ModelRobustnessEvaluator(model, device)
                                                                                                                                                                                        self.defense = AdversarialDefense(model, device)

                                                                                                                                                                                        # Initialize attacks
                                                                                                                                                                                        self._initialize_attacks()

                                                                                                                                                                                            def :_initialize_attacks(self):
                                                                                                                                                                                            """Initialize adversarial attacks"""
                                                                                                                                                                                            self.evaluator.add_attack('FGSM', FastGradientSignMethod(self.model, self.device))
                                                                                                                                                                                            self.evaluator.add_attack('PGD', ProjectedGradientDescent(self.model, self.device))
                                                                                                                                                                                            self.evaluator.add_attack('C&W', CarliniWagnerAttack(self.model, self.device))
                                                                                                                                                                                            self.evaluator.add_attack('DeepFool', DeepFoolAttack(self.model, self.device))

                                                                                                                                                                                                def :assess_security(self, test_loader: torch.utils.data.DataLoader) -> SecurityReport:
                                                                                                                                                                                                """Perform comprehensive security assessment"""
                                                                                                                                                                                                print("Starting AI model security assessment...")

                                                                                                                                                                                                # Evaluate robustness
                                                                                                                                                                                                report = self.evaluator.evaluate_robustness(test_loader)

                                                                                                                                                                                                print(f"\nSecurity Assessment Results:")
                                                                                                                                                                                                print(f"Overall Robustness Score: {report.overall_robustness_score:.4f}")
                                                                                                                                                                                                print(f"Security Level: {report.security_level}")
                                                                                                                                                                                                print(f"Vulnerabilities Found: {len(report.vulnerabilities)}")
                                                                                                                                                                                                print(f"Recommendations: {len(report.recommendations)}")

                                                                                                                                                                                            return report

                                                                                                                                                                                                def :apply_defenses(self, train_loader: torch.utils.data.DataLoader = None,
                                                                                                                                                                                                defense_methods: List[str] = None) -> nn.Module:
                                                                                                                                                                                                """Apply defense mechanisms"""
                                                                                                                                                                                                    if :defense_methods is None:
                                                                                                                                                                                                    defense_methods = ['adversarial_training']

                                                                                                                                                                                                    defended_model = self.model

                                                                                                                                                                                                        for :method in defense_methods:
                                                                                                                                                                                                            if :method == 'adversarial_training' and train_loader is not None:
                                                                                                                                                                                                            attack = FastGradientSignMethod(defended_model, self.device)
                                                                                                                                                                                                            defended_model = self.defense.adversarial_training(train_loader, attack)
                                                                                                                                                                                                                elif :method == 'defensive_distillation':
                                                                                                                                                                                                                defended_model = self.defense.defensive_distillation()

                                                                                                                                                                                                            return defended_model

                                                                                                                                                                                                                def :save_assessment_report(self, report: SecurityReport, filepath: str):
                                                                                                                                                                                                                """Save security assessment report"""
                                                                                                                                                                                                                report_dict = {
                                                                                                                                                                                                                'model_name': report.model_name,
                                                                                                                                                                                                                'assessment_date': report.assessment_date,
                                                                                                                                                                                                                'overall_robustness_score': report.overall_robustness_score,
                                                                                                                                                                                                                'security_level': report.security_level,
                                                                                                                                                                                                                'vulnerabilities': report.vulnerabilities,
                                                                                                                                                                                                                'recommendations': report.recommendations,
                                                                                                                                                                                                                'attack_results': [
                                                                                                                                                                                                                {
                                                                                                                                                                                                                'attack_type': r.attack_type,
                                                                                                                                                                                                                'success_rate': r.success_rate,
                                                                                                                                                                                                                'perturbation_norm': r.perturbation_norm,
                                                                                                                                                                                                                'original_accuracy': r.original_accuracy,
                                                                                                                                                                                                                'attacked_accuracy': r.attacked_accuracy,
                                                                                                                                                                                                                'samples_tested': r.samples_tested,
                                                                                                                                                                                                                'successful_attacks': r.successful_attacks,
                                                                                                                                                                                                                'execution_time': r.execution_time,
                                                                                                                                                                                                                'timestamp': r.timestamp
                                                                                                                                                                                                                }
                                                                                                                                                                                                                    for :r in report.attack_results
                                                                                                                                                                                                                    ]
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    with open(filepath, 'w') as f:
                                                                                                                                                                                                                    json.dump(report_dict, f, indent=2)

                                                                                                                                                                                                                    # Example usage and testing
                                                                                                                                                                                                                        if :__name__ == "__main__":
                                                                                                                                                                                                                        # Create a simple model for :testing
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

                                                                                                                                                                                                                                # Create synthetic dataset
                                                                                                                                                                                                                                    class :SyntheticDataset(torch.utils.data.Dataset):
                                                                                                                                                                                                                                        def :__init__(self, num_samples=1000, input_size=100, output_size=10):
                                                                                                                                                                                                                                        self.data = torch.randn(num_samples, input_size)
                                                                                                                                                                                                                                        self.targets = torch.randint(0, output_size, (num_samples,))

                                                                                                                                                                                                                                            def :__len__(self):
                                                                                                                                                                                                                                        return len(self.data)

                                                                                                                                                                                                                                            def :__getitem__(self, idx):
                                                                                                                                                                                                                                        return self.data[idx], self.targets[idx]

                                                                                                                                                                                                                                        # Create model and dataset
                                                                                                                                                                                                                                        model = SimpleModel()
                                                                                                                                                                                                                                        test_dataset = SyntheticDataset()
                                                                                                                                                                                                                                        test_loader = torch.utils.data.DataLoader(test_dataset, batch_size=32, shuffle=False)

                                                                                                                                                                                                                                        # Create security assessment system
                                                                                                                                                                                                                                        security_assessment = AISecurityAssessment(model, device='cpu')

                                                                                                                                                                                                                                        # Perform security assessment
                                                                                                                                                                                                                                        report = security_assessment.assess_security(test_loader)

                                                                                                                                                                                                                                        # Save assessment report
                                                                                                                                                                                                                                        security_assessment.save_assessment_report(report, "security_assessment_report.json")

                                                                                                                                                                                                                                        print("\nSecurity assessment completed and saved to 'security_assessment_report.json'")