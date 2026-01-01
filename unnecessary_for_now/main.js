// document.getElementById('fetchData').addEventListener('click', async () => {
//   const query = `
//     query {
//       yourQueryName {
//         field1
//         field2
//       }
//     }
//   `;

//   const res = await fetch('http://localhost:4000/graphql', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ query })
//   });

//   const data = await res.json();
//   document.getElementById('output').textContent = JSON.stringify(data, null, 2);
// });
