<template>
  <div>
    <h1>About me</h1>
    <div style="display: flex; align-items: flex-start; gap: 20px; margin-top: 2em;">
      <div style="flex: 3;">
        <p>I was born in May 2001 in Poland. Already in elementary school, I developed an interest in simple website
          creation using HTML, which later shaped my career and education path. In 2020, I passed my high school final
          exams
          with extended-level English, mathematics, and computer science, and began my engineering studies in Technical
          Computer Science at Wrocław University of Science and Technology.</p>

        <p>During my engineering studies, I explored various fields of computer science: microcontrollers, databases,
          object-oriented programming in Java, metaheuristic algorithms, computer networks, and of course, web
          applications.
          It was ultimately web applications that I chose to specialize in. While still pursuing my bachelor's degree, I
          started working at Capgemini as an intern, where I became familiar with SAP cloud technologies such as SAPUI5
          and
          the Cloud Application Programming Model. It was using these technologies that I wrote my engineering thesis,
          in
          which I presented the entire SAP technology stack, including the Fiori application, the CAP service, and the
          SAP
          HANA database system.</p>
      </div>
      <div style="flex: 2;">
        <img src="../photos/zugSptz.jpg"
          style="height: 300px; width: auto; object-fit: cover; float:none; border-radius: 30px; margin: 10px; transition: all 1.2s;" />
        <img src="../photos/sleza.jpg"
          style="height: 300px; width: auto; object-fit: cover; float:none; border-radius: 30px; margin: 10px; transition: all 1.2s;" />
      </div>
    </div>

    <div style="display: flex; align-items: flex-start; gap: 20px; margin-top: 2em;">
      <div style="flex: 2;">
        <img src="../photos/poObronie.jpg"
          style="height: 300px; width: auto; object-fit: cover; float:right; border-radius: 30px; margin: 10px; transition: all 1.2s;" />
        <img src="../photos/inz.jpg"
          style="height: 300px; width: auto; object-fit: cover; float:right; border-radius: 30px; margin: 10px; transition: all 1.2s;" />
      </div>
      <div style="flex: 3;">
        <p>
          I successfully defended my engineering thesis with a grade of very good, and in the meantime, I continued
          working
          at Capgemini as a junior. After completing my bachelor’s degree, I decided to continue my studies at Wrocław
          University of Science and Technology for my master’s degree, this time in the field of IT Automation System.
          This
          allowed me to
          gain a solid understanding of machine learning, which was gaining popularity at that time. I had the
          opportunity
          to experiment with reinforcement learning algorithms as well as various types of neural networks. What
          particularly caught my attention were deep convolutional neural networks, and it was on this topic that I
          wrote my
          master’s thesis. Since, beyond technical subjects, I’m passionate about history and have always enjoyed
          numismatics, I prepared a dataset containing coins from the Roman Empire period and investigated how CNNs
          would
          perform in their classification. For this purpose, I applied both pre-trained networks (transfer learning) and
          conducted research on my own custom architecture. I successfully defended this thesis as well, also earning a
          very
          good grade.
        </p>
      </div>
    </div>
    <div style="margin-top: 2em;">
      <p>In the meantime, I continuously worked as an SAP BTP developer. My experience includes working on Fiori
        applications, clean core extensions for S/4HANA developed using SAP CAP, and workflows created with the SAP
        Build
        Process Automation tool. I have been involved in both smaller and larger system extensions as well as complete
        migrations to the S/4HANA system. Additionally, I participated in various trainings and Code Jams conducted by
        globally
        recognized SAP advocates. I even had opportunity to be a presenter myself during SAP meetup hosted in Gdańsk.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'about',
}
</script>
