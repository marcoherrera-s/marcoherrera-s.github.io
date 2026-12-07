@def title = "Fundamentos"
@def tags = ["física-estadística", "física"]

# fundamentos de la mecánica estadística

- La mecánica estadística trata de usar las leyes microscópicas de la física para obtener una descripción macroscópica de la naturaleza.
- Si alguien nos da una caja con $10^{23}$ partículas, y nos dicen su masa, su posición, su carga. ¿Qué podemos decir de lo que hay en la caja?
- ¿Está mojada? ¿Está caliente? ¿Qué color es? ¿Está en peligro de explotar?
- Hay conceptos que sólo emergen pensando en una colección enorme de partículas.
- No tiene sentido preguntarse por la temperatura de un electrón.
- La mecánica cuántica fue descubierta aplicando métodos estadísticos al analizar el espectro de la luz emitida por objetos calientes.

# El ensamble microcanónico

- Empezamos considerando un sistema aislado con energía fija $E$.
- Cuando tenemos sistemas con pocos grados de libertad definidos por un Hamiltoniano $\hat{H}$, lo que procede es resolver la ecuación de Schrödinger independiente del tiempo. $$
\hat{H}\ket{\psi} = E\ket{\psi}
$$
- Ahora nos interesan hamiltonianos con demasiados grados de libertad.
- Los eigenestados de energía $\ket{\psi}$ en estos sistemas son complicados porque contienen información detallada sobre todas las configuraciones posibles de las partículas. Y en el contexto de la mecánica estadística, estos eigenestados son llamados *microestados*.
- En la práctica es muy difícil obtener el microestado que describe a estas partículas, pero eso no importa, porque aunque lo tuviéramos, no nos serviría de nada.
- La función de onda casi nunca captura la física de lo que está pasando porque las cosas que de verdad pasan macroscópicamente no son descritas por un único estado cuántico puro.
- Ningún sistema está perfectamente aislado, así que puede haber pequeñas perturbaciones y cierta probabilidad de que transite a otro estado.
- Si la perturbación es pequeña, las transiciones serán a estados que tengan la misma o casi la misma energía.
- Vamos a describir al sistema en términos de una distribución de probabilidad sobre los estados cuánticos. Es decir, el sistema está en un estado mezclado y no en un estado puro.
- Como fijamos la energía $E$, los estados con otra energía tienen probabilidad cero. Cuánta le toca a cada uno de los de energía $E$ es lo que falta averiguar.
- Denotamos una base para esos estados como $\ket{\phi_{i}}$ y la probabilidad de que el sistema esté en un estado dado como $p(\phi_{i})$.
- Sabemos que más o menos, si pudiéramos repetir un experimento muchas veces, el **valor esperado** sería como una especie de promedio de nuestros resultados.
- Entonces, para una variable aleatoria $A$, el valor esperado sabemos que es:
$$
\braket{ A } = \sum_{n} a_{n}p_{n}
$$
donde bueno, $a_{n}$ son los valores que puede tomar $A$ y $p_{n}$ sus respectivas probabilidades asociadas.


---
Un paréntesis rapidito. Sabemos bien que un sistema cuántico en un estado puro está representado por el vector de estado $\ket{\psi}$ que vive en un espacio de Hilbert, y que $L_{2}$ y bla, bla, bla. Después, los posibles estados de una medición están asociados a un conjunto de eigenestados $\ket{a_{n}}$ que forman una base ortonormal en ese espacio.

Entonces, cuando medimos una propiedad del sistema, digamos el valor de un observable $A$, el sistema colapsa a uno de esos eigenestados de ese observable. La probabilidad de que el sistema colapse al estado $\ket{a_{n}}$ (suponiendo que los eigenvalores no se repiten) viene dada por:
$$
p_{n}=|\braket{ a_{n}| \psi }|^{2}
$$

$\braket{ a_{n} |\psi  }$ es un producto interno. Este producto interno, como el producto punto, recuerdo que siempre me gustó verlo como la siguiente pregunta: ¿Qué tanto se parece el estado $\ket{\psi}$ al estado $\ket{a_{n}}$? Lo que nos da es un número complejo, con una magnitud o "tamaño de la superposición" y una fase, que por ahora no nos importa. Si la magnitud es uno, es el mismo estado físico; si es cero, son ortogonales.

Cuando aplicamos el módulo cuadrado al producto interno, se elimina la fase y nos queda un número real no negativo. Por lo que, básicamente, nos dice cuánta "contribución" del estado $\ket{a_{n}}$ está contenida en el estado $\ket{\psi}$.
se puede decir un poco más sobre esto, pues según la interpretación de copenhague, antes de una medición, el estado del sistema $\ket{\psi}$ es una superposición de los posibles resultados y realizar una medición hace que el sistema "colapse" a uno de los eigenestados del observable medido, justamente con la probabilidad dada por $|\braket{ a_{n} | \psi }|^{2}$ y algo importante es que parece que la naturaleza de este colapso es no determinista. 


Bohr ya decía que no tiene sentido hablar del sistema sin considerar el aparato de medición, pues la mecánica cuántica solo describe las relaciones entre observables y los resultados medibles. Esto es divertido, porque cuando se toma demasiado en serio esta interpretación, entonces la mecánica cuántica no necesita ninguna otra explicación más profunda; simplemente describe lo que podemos medir, y entonces surge el famoso: [cállate y calcula](https://en.wikipedia.org/wiki/Copenhagen_interpretation#Principles) (frase que se suele atribuir a David Mermin).

Pero bueno, aquí no estamos para hablar de interpretaciones de la mecánica cuántica. Que fíjense que la de Roger Penrose suena curiosa, la que habla de la gravedad, aunque luego la extiende a temas de conciencia y ahí parece que se fumó un porro. Básicamente, dice que si un objeto está en superposición, entonces está asociado con masas en lugares diferentes. Supongamos un planeta en dos posiciones: esto hace que la gravedad misma no pueda soportar esta superposición por mucho tiempo, así que es la gravedad la que fuerza al sistema a colapsar a un estado definido sin necesitar de un observador o un medidor. Solo es que esa energía gravitacional asociada a la superposición crea una especie de inestabilidad.

Esto pues ya está curioso porque ya está implicando que la gravedad puede actuar como un límite entre el mundo cuántico y el clásico, pues en sistemas pequeños, como electrones, esa energía gravitacional es tan insignificante que puede mantenerse en superposición por más tiempo.



Bueno, ya ahora sí, que nomás me entretengo en otras cosas. Lo único que quería hacer era decir algunas cositas respecto a la probabilidad:
$$
p_{n}=|\braket{ a_{n}| \psi }|^{2}
$$
---
Entonces, sustituyendo nuestra probabilidad en nuestra expresión para el valor esperado, tendríamos que:
$$
\braket{ A } = \sum_{n} a_{n}p_{n} = \sum_{n}a_{n}|\braket{ a_{n}| \psi }|^{2}
$$
Por propiedades de los complejos, tenemos que
$$
\braket{ A } = \sum_{n}a_{n}\braket{ \psi | a_{n}} \braket{ a_{n} | \psi }
$$
Y como $a_{n}$ es simplemente un escalar, podemos reacomodar tal que:
$$
\braket{ A } = \sum_{n}\braket{ \psi |a_{n}| a_{n}} \braket{ a_{n} | \psi }
$$
Si pensamos en $A$ no sólo como una variable aleatoria común, sino como un observable, entonces notamos que los valores $a_{n}$ que puede tomar son los eigenvalores asociados a un eigenestado $\ket{a_{n}}$ por medio de la ecuación
$$
A\ket{a_{n}} = a_{n}\ket{a_{n}}
$$
Por lo tanto
$$
\braket{ A } = \sum_{n}\braket{ \psi |A| a_{n}} \braket{ a_{n} | \psi }
$$
---
Ahora, aquí recordamos rápidamente que como $\left\{ \ket{a_{n}} \right\}$ es una base discreta, entonces cada $\ket{\psi}$ tiene una expansión única
$$
\ket{\psi} = \sum_{n}c_{n}\ket{a_{n}}
$$
Por lo que haciendo
$$
\braket{ a_{m} | \psi } = \sum_{n}c_{n}\braket{ a_{m} | a_{n}}
$$
Como $\left\{ \ket{a_{n}} \right\}$ es base ortonormal, tenemos que $\braket{a_m | a_n} = \delta_{mn}$:
$$
\braket{a_m | \psi} = \sum_{n} c_n \delta_{mn}.
$$
Y como $\delta_{mn} = 0$ para $n \neq m$ y $1$ para $n = m$, la suma se reduce únicamente al término donde $n = m$:
$$
\braket{a_m | \psi} = c_m.
$$


Entonces
$$
\begin{aligned}
\ket{\psi} &= \sum_{n}\braket{ a_{n} | \psi } \ket{a_{n}} \\
&= \sum_{n}\ket{a_{n}} \braket{ a_{n} | \psi } \\
&= \left( \sum_{n}\ket{a_{n}} \bra{a_{n}} \right)\ket{\psi}
\end{aligned}
$$
Por lo tanto, definimos $\sum_{n}\ket{a_{n}} \bra{a_{n}}$ como el operador identidad.
$$
\sum_{n}\ket{a_{n}} \bra{a_{n}} = \mathbb{1}
$$
---
Ahora sí, teníamos que
$$
\braket{ A } = \sum_{n}\braket{ \psi |A| a_{n}} \braket{ a_{n} | \psi }
$$
Y como vemos, se asoma ahí un operador identidad, por lo que finalmente nos quedaría
$$
\braket{ A } = \braket{ \psi|A | \psi }
$$
Esto es para un estado puro. Si ahora el estado puro es el microestado $\ket{\phi_{i}}$, su valor esperado es $\braket{ \phi_{i} |A| \phi_{i} }$.

Y como estamos en un estado mezclado, entonces el valor esperado del observable $A$ para el sistema completo es el promedio ponderado de los valores esperados de los distintos estados puros:
$$
\braket{ A } = \sum_{i}p(\phi_{i})\braket{ \phi_{i} |A| \phi_{i} }
$$
Por lo que nuestra meta sería entender qué distribución de probabilidad $p(\phi_{i})$ es mejor para sistemas grandes.

Primero hay que plantear bien el patio de juegos, hablar sobre con qué tipo de situaciones estamos tratando. Es con sistemas que han permanecido aislados por un tiempo, ya que esto nos asegura que la energía y el momento en el sistema ya han sido redistribuidos entre las tantas partículas y cualquier memoria de las condiciones iniciales, por especiales que hayan sido, se ha perdido, salvo la de las cantidades que se conservan, como la energía.

En lenguaje matemático, lo que queremos es que la distribución de probabilidad sea independiente del tiempo, lo que a su vez nos va a asegurar que el valor esperado de los observables macroscópicos también sean independientes del tiempo.

En estos casos, decimos que el sistema se encuentra en *equilibrio*.

Entonces, ya en este marco. Ja, marco, así me llamo. Ya podemos decir nuestra primera idea esencial y gran suposición de la mecánica estadística.

**_Para un sistema aislado en equilibrio, todos los microestados accesibles son igualmente probables._**

Con accesible nos referimos a que cualquier estado puede ser alcanzado mediante las pequeñas perturbaciones que experimenta el sistema. Por ahora tomaremos esto como todos los estados que tienen la misma energía $E$, por lo que
$$
\Omega(E) = \text{\# de estados con energía E}
$$
En rigor, en un sistema macroscópico los niveles están tan juntos que se cuentan los estados con energía entre $E$ y $E+\delta E$.

Y como ya dijimos que todos los estados son igualmente probables, entonces la probabilidad de que el sistema con energía fija $E$ esté en el estado $\ket{\phi_{i}}$ es simplemente
$$
p(\phi_{i}) = \frac{1}{\Omega(E)}
$$
Y a esta distribución de probabilidad, que es muy importante para sistemas con energía fija, es lo que llamamos **ensamble microcanónico**.

---
Estas notas siguen de cerca las de [*Statistical Physics* de David Tong](https://www.damtp.cam.ac.uk/user/tong/statphys.html).
