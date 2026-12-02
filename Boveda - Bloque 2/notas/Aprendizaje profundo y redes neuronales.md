El **aprendizaje profundo** (*deep learning*) es la parte del [[Aprendizaje automático (supervisado, no supervisado, por refuerzo)|aprendizaje automático]] que usa **redes neuronales con muchas capas**. «**Profundo**» = muchas capas ocultas.

Una **red neuronal artificial** se inspira en el cerebro: **neuronas** organizadas en **capas** (entrada, capas **ocultas**, salida). Cada conexión tiene un **peso**; cada neurona suma sus entradas ponderadas y aplica una **función de activación** (ReLU, sigmoide…). Aprende ajustando los pesos para reducir el error mediante **retropropagación** (*backpropagation*) y **descenso del gradiente**. Se entrenan con **GPU**, **TPU** y **NPU**.

Arquitecturas que hay que reconocer: **perceptrón multicapa** (datos tabulares), **CNN** (convolucional: **imágenes**), **RNN** y **LSTM** (**secuencias**: texto, voz, series temporales), **Transformer** (lenguaje, con mecanismo de **atención**), **[[GAN (red generativa antagónica)|GAN]]** (generador + discriminador), **autocodificador** (comprimir, quitar ruido, anomalías) y **modelos de difusión** (generar imágenes quitando ruido paso a paso).

Es un enfoque **conexionista**: flexible pero opaco («caja negra»). La **IA generativa** y los [[LLM (gran modelo de lenguaje)|LLM]] son aprendizaje profundo. Hito: en **2012** la red AlexNet arrasa en reconocimiento de imágenes gracias a las GPU.

[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]
