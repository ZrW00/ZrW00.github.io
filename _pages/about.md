---
layout: home
permalink: /
title: Zongru Wu
excerpt: "Zongru Wu studies continuous adaptation in AI agents, GUI interaction, and language model security."
redirect_from:
  - /about/
  - /about.html
---

<h2 id="about-me">About</h2>

<div class="panel bio" markdown="1">

I am a PhD candidate at the School of Cyber Science and Engineering, **Shanghai Jiao Tong University**, advised by [Gongshen Liu](https://www.cs.sjtu.edu.cn/jiaoshiml/liugongshen.html) and [Zhuosheng Zhang](https://bcmi.sjtu.edu.cn/home/zhangzs/). I am also a visiting PhD student at the School of Computing, **National University of Singapore**, working with [Wynne Hsu](https://www.comp.nus.edu.sg/~whsu/), [Mong Li Lee](https://www.comp.nus.edu.sg/~leeml/) and [Hao Fei](https://haofei.vip/). I received my bachelor's degree in Cyber Science and Engineering from Wuhan University in 2022.

My research focuses on **LLM agents** and **language model security**. I study how agents continually adapt after deployment, interact with graphical interfaces, and respond to backdoor attacks.

<div class="collaboration">
  <strong>Prospective collaborators:</strong> Feel free to <a href="mailto:{{ site.author.email }}">email me</a> to discuss or collaborate on any research topic that interests you.
  <span lang="zh-Hans">欢迎邮件联系我，讨论或合作任何你感兴趣的课题。</span>
</div>
</div>

<h2 id="-news">News</h2>

<div class="panel news" tabindex="0" aria-labelledby="-news" markdown="1">

- *2026.11* [TrojanRAG](https://doi.org/10.1016/j.neunet.2026.109951) has been accepted at Neural Networks.
- *2026.05* [Mobile-Aptus](https://doi.org/10.1109/TASLPRO.2026.3698245) has been accepted at IEEE TASLP.
- *2026.03* [AutoSOP](https://doi.org/10.1007/978-981-92-2856-0_34) has been accepted at KSEM 2026.
- *2026.02* [StaR](https://arxiv.org/abs/2509.13615) has been accepted at CVPR 2026.
- *2025.11* [GEM](https://arxiv.org/abs/2505.12842) has been accepted at AAAI 2026.
- *2025.08* [AgentGhost](https://aclanthology.org/2025.findings-emnlp.411/) has been accepted at EMNLP 2025 Findings.
- *2025.07* [TMKE](https://iccv.thecvf.com/virtual/2025/poster/230) has been accepted at ICCV 2025.
- *2025.05* [OS-Kairos](https://aclanthology.org/2025.findings-acl.348/) has been accepted at ACL 2025 Findings.
- *2025.05* [MKF-ADS](https://doi.org/10.1109/TVT.2025.3564575) has been accepted at IEEE TVT.
- *2025.02* [Backdoor Attacks and Countermeasures in Natural Language Processing Models](https://ieeexplore.ieee.org/document/10905032) has been accepted at IEEE TNNLS.
- *2024.12* [A Survey on Textual Backdoor Defense for Language Models](https://jcs.iie.ac.cn/xxaqxb/ch/reader/view_abstract.aspx?file_no=20260203&flag=1) has been accepted at Journal of Cyber Security.
- *2024.12* [SynGhost](https://aclanthology.org/2025.findings-naacl.196/) has been accepted at NAACL 2025 Findings.
- *2024.12* [GraCeFul](https://aclanthology.org/2025.coling-main.220/) has been accepted at COLING 2025.
- *2024.08* [MuScleLoRA](https://aclanthology.org/2024.acl-long.441/) has been accepted at ACL 2024.

</div>

<h2 id="-publications">Publications</h2>
<p class="legend"><sup>†</sup> Corresponding author</p>

### Preprints

<article class="paper featured" markdown="1">
<div class="illustration"><a class="figure" href="images/muse.png" aria-label="Enlarge figure for Metacognitive Unison Self-Evolution"><img src="images/muse.png" alt="Five stages of agent evolution from human-engineered maintenance to recursive meta-evolution" loading="lazy"></a></div>

<span class="venue">Featured Preprint</span>

#### [Metacognitive Unison Self-Evolution](https://arxiv.org/abs/2611.38731)

**Zongru Wu**, Hongbo Qiu, Yi Ren, Bobo Li, Tianjie Ju, Kelvin J. L. Koa, Wynne Hsu, Mong Li Lee, Hao Fei, Zhuosheng Zhang<sup>†</sup>, Gongshen Liu<sup>†</sup>, Michael Wooldridge, Shengqiong Wu<sup>†</sup>

- Most agents remain largely fixed after deployment. How can they **continuously adapt** to dynamic, open-ended environments?
- We formalize agent evolution through a six-component **evolutionary strategy** and define **five stages** based on evolutionary autonomy, supervision autonomy, and the scope and coordination of updates.
- **MUSE** explores Stage 4, metacognitive self-evolution. It diagnoses capability gaps to decide when and what to update, derives tasks and rewards from interactions, and coordinates changes to model weights, tools, experience, and principles.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/queryInferenceDemo.png" aria-label="Enlarge figure for Smoothing Grounding and Reasoning for MLLM-Powered GUI Agents with Query-Oriented Pivot Tasks"><img src="images/queryInferenceDemo.png" alt="Smoothing Grounding and Reasoning for MLLM-Powered GUI Agents with Query-Oriented Pivot Tasks figure" loading="lazy"></a></div>

<span class="venue preprint">Preprint</span>

#### [Smoothing Grounding and Reasoning for MLLM-Powered GUI Agents with Query-Oriented Pivot Tasks](https://arxiv.org/abs/2503.00401)

**Zongru Wu**, Pengzhou Cheng, Zheng Wu, Tianjie Ju, Zhuosheng Zhang<sup>†</sup>, Gongshen Liu<sup>†</sup>

- Query inference connects visual grounding with action selection by teaching GUI agents to infer the intent behind a target element.

</article>

### Published and Accepted Papers

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/CVPR2026.png" aria-label="Enlarge figure for See, Think, Act: Teaching Multimodal Agents to Effectively Interact with GUI by Identifying Toggles"><img src="images/CVPR2026.png" alt="See, Think, Act figure" loading="lazy"></a></div>

<span class="venue">CVPR 2026</span>

#### [See, Think, Act: Teaching Multimodal Agents to Effectively Interact with GUI by Identifying Toggles](https://arxiv.org/abs/2509.13615)

**Zongru Wu**, Rui Mao, Zhiyuan Tian, Pengzhou Cheng, Tianjie Ju, Zheng Wu, Lingzhong Dong, Haiyue Sheng, Zhuosheng Zhang<sup>†</sup>, Gongshen Liu<sup>†</sup>

- StaR identifies the current and desired states of a GUI toggle before deciding whether to click it.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/COLING2025.png" aria-label="Enlarge figure for Gracefully Filtering Backdoor Samples for Generative Large Language Models without Retraining"><img src="images/COLING2025.png" alt="Gracefully Filtering Backdoor Samples for Generative Large Language Models without Retraining figure" loading="lazy"></a></div>

<span class="venue">COLING 2025</span>

#### [Gracefully Filtering Backdoor Samples for Generative Large Language Models without Retraining](https://aclanthology.org/2025.coling-main.220/)

**Zongru Wu**, Pengzhou Cheng, Lingyong Fang, Zhuosheng Zhang<sup>†</sup>, Gongshen Liu<sup>†</sup>

- GraCeFul separates poisoned samples from clean data by clustering their gradients in the frequency domain, without retraining the model.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/ACL2024.png" aria-label="Enlarge figure for Acquiring Clean Language Models from Backdoor Poisoned Datasets by Downscaling Frequency Space"><img src="images/ACL2024.png" alt="Acquiring Clean Language Models from Backdoor Poisoned Datasets by Downscaling Frequency Space figure" loading="lazy"></a></div>

<span class="venue">ACL 2024</span>

#### [Acquiring Clean Language Models from Backdoor Poisoned Datasets by Downscaling Frequency Space](https://aclanthology.org/2024.acl-long.441/)

**Zongru Wu**, Zhuosheng Zhang<sup>†</sup>, Pengzhou Cheng, Gongshen Liu<sup>†</sup>

- MuScleLoRA slows the learning of low-frequency backdoor patterns so language models can learn from clean examples in poisoned datasets.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/trojanrag.png" aria-label="Enlarge figure for TrojanRAG: Retrieval-Augmented Generation Can Be a Backdoor Driver in Large Language Models"><img src="images/trojanrag.png" alt="TrojanRAG overview of retrieval and generation" loading="lazy"></a></div>

<span class="venue journal">Neural Networks</span>

#### [TrojanRAG: Retrieval-Augmented Generation Can Be a Backdoor Driver in Large Language Models](https://doi.org/10.1016/j.neunet.2026.109951)

Pengzhou Cheng, Yidong Ding, Tianjie Ju, **Zongru Wu**, Wei Du, Haodong Zhao, Haiyang Yu, Ping Yi, Zhuosheng Zhang<sup>†</sup>, Gongshen Liu<sup>†</sup>

- TrojanRAG shows how a compromised retriever can steer language model responses across tasks without changing the generator.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/mobile-aptus.png" aria-label="Enlarge figure for Mobile-Aptus: Confidence-Driven Proactive and Robust Interaction in MLLM-Based Mobile-Using Agents"><img src="images/mobile-aptus.png" alt="Mobile-Aptus requests help during a shopping task" loading="lazy"></a></div>

<span class="venue journal">TASLP 2026</span>

#### [Mobile-Aptus: Confidence-Driven Proactive and Robust Interaction in MLLM-Based Mobile-Using Agents](https://doi.org/10.1109/TASLPRO.2026.3698245)

Zheng Wu, Pengzhou Cheng, **Zongru Wu**, Yuan Guo, Tianjie Ju, Aston Zhang, Gongshen Liu, Zhuosheng Zhang<sup>†</sup>

- Mobile-Aptus calibrates confidence at each step so mobile agents can decide when to act independently and when to ask for help.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/autosop.png" aria-label="Enlarge figure for Domain Adaptation of MLLM-Based GUI Agents in Documentation-Rich Environments with Standard Operating Procedures"><img src="images/autosop.png" alt="AutoSOP converts manuals into plans for navigating software interfaces" loading="lazy"></a></div>

<span class="venue">KSEM 2026</span>

#### [Domain Adaptation of MLLM-Based GUI Agents in Documentation-Rich Environments with Standard Operating Procedures](https://doi.org/10.1007/978-981-92-2856-0_34)

Lingzhong Dong, Ziqi Zhou, Pengzhou Cheng, **Zongru Wu**, Zheng Wu, Gongshen Liu<sup>†</sup>, Zhuosheng Zhang<sup>†</sup>

- AutoSOP turns software manuals into page-transition rules that guide GUI agents through unfamiliar tasks and reduce invalid actions.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/AAAI2026.png" aria-label="Enlarge figure for GEM: Gaussian Embedding Modeling for Out-of-Distribution Detection in GUI Agents"><img src="images/AAAI2026.png" alt="GEM figure" loading="lazy"></a></div>

<span class="venue">AAAI 2026</span>

#### [GEM: Gaussian Embedding Modeling for Out-of-Distribution Detection in GUI Agents](https://arxiv.org/abs/2505.12842)

Zheng Wu, Pengzhou Cheng, **Zongru Wu**, Lingzhong Dong, Zhuosheng Zhang<sup>†</sup>

- GEM models the distribution of distances between input embeddings and their centroid to identify unfamiliar requests for GUI agents.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/EMNLP2025.png" aria-label="Enlarge figure for Hidden Ghost Hand: Unveiling Backdoor Vulnerabilities in MLLM-Powered Mobile GUI Agents"><img src="images/EMNLP2025.png" alt="Hidden Ghost Hand figure" loading="lazy"></a></div>

<span class="venue">EMNLP 2025</span>

#### [Hidden Ghost Hand: Unveiling Backdoor Vulnerabilities in MLLM-Powered Mobile GUI Agents](https://aclanthology.org/2025.findings-emnlp.411/)

Pengzhou Cheng, Haowen Hu, Zheng Wu, **Zongru Wu**, Tianjie Ju, Daizong Ding, Zhuosheng Zhang<sup>†</sup>, Gongshen Liu<sup>†</sup>

- AgentGhost reveals how triggers across multiple interactions can compromise mobile GUI agents. We also evaluate a defense against these attacks.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/ICCV2025.png" aria-label="Enlarge figure for Can Knowledge be Transferred from Unimodal to Multimodal? Investigating the Transitivity of Multimodal Knowledge Editing"><img src="images/ICCV2025.png" alt="Can Knowledge be Transferred from Unimodal to Multimodal? Investigating the Transitivity of Multimodal Knowledge Editing figure" loading="lazy"></a></div>

<span class="venue">ICCV 2025</span>

#### [Can Knowledge be Transferred from Unimodal to Multimodal? Investigating the Transitivity of Multimodal Knowledge Editing](https://iccv.thecvf.com/virtual/2025/poster/230)

Lingyong Fang, Xinzhong Wang, Depeng Wang, **Zongru Wu**, Ya Guo, Huijia Zhu<sup>†</sup>, Zhuosheng Zhang, Gongshen Liu<sup>†</sup>

- The TMKE benchmark tests whether knowledge edits made in one modality carry over to another across three multimodal models and five editing methods.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/ACL2025.png" aria-label="Enlarge figure for OS-Kairos: Adaptive Interaction for MLLM-Powered GUI Agents"><img src="images/ACL2025.png" alt="OS-Kairos figure" loading="lazy"></a></div>

<span class="venue">ACL 2025</span>

#### [OS-Kairos: Adaptive Interaction for MLLM-Powered GUI Agents](https://aclanthology.org/2025.findings-acl.348/)

Pengzhou Cheng, Zheng Wu, **Zongru Wu**, Tianjie Ju, Aston Zhang, Zhuosheng Zhang<sup>†</sup>, Gongshen Liu<sup>†</sup>

- OS-Kairos estimates confidence at each step to decide when a GUI agent should request human input.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/TNNLS.png" aria-label="Enlarge figure for Backdoor Attacks and Countermeasures in Natural Language Processing Models: A Comprehensive Security Review"><img src="images/TNNLS.png" alt="Backdoor Attacks and Countermeasures in Natural Language Processing Models figure" loading="lazy"></a></div>

<span class="venue journal">IEEE TNNLS 2025</span>

#### [Backdoor Attacks and Countermeasures in Natural Language Processing Models: A Comprehensive Security Review](https://ieeexplore.ieee.org/document/10905032)

Pengzhou Cheng, **Zongru Wu**, Wei Du, Haodong Zhao, Wei Lu, Gongshen Liu<sup>†</sup>

- We review backdoor attacks and defenses across the NLP model lifecycle and compare the assumptions behind existing countermeasures.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/NAACL2025.png" aria-label="Enlarge figure for SynGhost: Invisible and Universal Task-agnostic Backdoor Attack via Syntactic Transfer"><img src="images/NAACL2025.png" alt="SynGhost figure" loading="lazy"></a></div>

<span class="venue">NAACL 2025</span>

#### [SynGhost: Invisible and Universal Task-agnostic Backdoor Attack via Syntactic Transfer](https://aclanthology.org/2025.findings-naacl.196/)

Pengzhou Cheng, Wei Du, **Zongru Wu**, Fengwei Zhang, Libo Chen, Zhuosheng Zhang<sup>†</sup>, Gongshen Liu<sup>†</sup>

- SynGhost reveals how syntactic patterns can trigger backdoors across downstream tasks. The maxEntropy filter identifies suspicious inputs.

</article>

<article class="paper" markdown="1">
<div class="illustration"><a class="figure" href="images/mkf-ads.png" aria-label="Enlarge figure for MKF-ADS: Multi-Knowledge Fusion Based Anomaly Detection System in Vehicular Control Area Networks"><img src="images/mkf-ads.png" alt="Teacher and student models in MKF-ADS" loading="lazy"></a></div>

<span class="venue journal">IEEE TVT 2025</span>

#### [MKF-ADS: Multi-Knowledge Fusion Based Anomaly Detection System in Vehicular Control Area Networks](https://doi.org/10.1109/TVT.2025.3564575)

Pengzhou Cheng, Shouxuan Liu, **Zongru Wu**, Lixing Tan, Gongshen Liu<sup>†</sup>

- MKF-ADS combines temporal patterns within individual signals with dependencies across signals to detect anomalies in vehicle networks.

</article>


<h2 id="-tutorials-and-contributions">Tutorials and contributions</h2>

<div class="panel tutorials" markdown="1">

I contributed to two course series on large language models.

- [大模型开发全流程](https://www.hiascend.com/edu/growth/lm-development#classification-floor-1)
- [Dive into LLMs · 动手学大模型](https://github.com/Lordog/dive-into-llms)

</div>

<h2 id="-honors-and-awards">Honors and awards</h2>

- *2024.12* First-Class Cybersecurity Scholarship, Shanghai Jiao Tong University
- *2023.10* Excellent Student Award, Shanghai Jiao Tong University
- *2022.06* Excellent Bachelor's Thesis, Wuhan University
- *2022.05* Outstanding Graduate, Wuhan University
- *2021.08* Second Prize, 14th National College Student Information Security Contest (CISCN)
- *2021* Meritorious Winner, Mathematical Contest in Modeling (MCM)

<h2 id="-educations">Education</h2>

- *Oct 2025 – Present* **National University of Singapore**<br>Visiting PhD student, School of Computing
- *Sep 2022 – Present* **Shanghai Jiao Tong University**<br>PhD candidate, School of Cyber Science and Engineering
- *Sep 2018 – Jun 2022* **Wuhan University**<br>Bachelor of Engineering, School of Cyber Science and Engineering

<h2 id="-academic-service">Academic service</h2>

<div class="panel service" markdown="1">

**Conference reviewer** · ACL ARR 2024, NAACL ARR 2025, IJCNN 2025, ACL ARR 2025, EMNLP ARR 2025, CHI 2026, ICLR 2026, ICML 2026

**Journal reviewer** · Pattern Recognition, IJHCI, TALLIP

**Teaching assistant** · Operating System, Spring 2024 and Spring 2025

</div>
