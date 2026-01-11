<h1>Lunatrak</h1>
<p>
  A sleep tracker app created with <b>Next.js</b> and <b>Supabase</b>.
</p>

<ul>
  <li>
    You may visit the deployed app here:<br>
    <a href="https://lunatrak.vercel.app" target="_blank">
      <b>lunatrak.vercel.app</b>
    </a>
  </li>
</ul>

<hr>

<h2>Features</h2>
<ul>
  <li>
    <b>Login/logout-based user authorization and authentication + Google OAuth integration</b><br>
    Users may register and log in accounts created from the app or with an existing Google account.
  </li><br>
  
  <li>
    <b>Sleep record management</b><br>
    Users can add and delete sleep records that include durations with their corresponding quality (<b>Excellent</b>, <b>Good</b>, <b>Average</b>, <b>Poor</b>, and <b>Terrible</b>).
  </li><br>
  
  <li><b>User dashboard</b><br>
    The app provides a dashboard that provides users information about their sleeping activity, such as average and best sleep times, sleep history, total sleep records, as well as 
    trends based on their sleep duration hours.
  </li><br>

  <li><b>'Sleep Duration Trends' section</b><br>
    Sleep duration trends are sorted through the following categories: <b>Optimal</b> (<i>7+ hours</i>), <b>Moderate</b> (<i>3-7 hours</i>), and <b>Low</b> (<i><3 hours</i>).
  </li><br>

  <li><b>Responsive UI</b><br>
    Seamless experience in navigating throughout the app via desktop, tablet, and mobile layouts.
  </li>
</ul>

<hr>

<h2>Tech Stack</h2>
<table>
  <tr>
    <th><b>Name</b></th>
    <th><b>Details</b></th>
  </tr>

  <tr>
    <td>
      <b>Supabase</b><br>
      (<i><code>@supabase/supabase-js</code> 2.89.0</i>)
    </td>
    <td>BaaS</td>
  </tr>

  <tr>
    <td>
      <b>PostgreSQL</b>
    </td>
    <td>Database</td>
  </tr>

  <tr>
    <td><b>Google Auth Platform</b></td>
    <td>Google account integration via OAuth</td>
  </tr>

  <tr>
    <td>
      <b>Next.js 16.1.1</b><br>
      <b>TypeScript 5.9.3</b>
    </td>
    <td>Front-end</td>
  </tr>

  <tr>
    <td>
      <b>React 19.2.3</b><br>
      <b>Tailwind CSS 4.1.18</b><br>
      <code>react-chartjs-2</code> <b>5.3.1</b>
    </td>
    <td>UI</td>
  </tr>
</table>

<hr>

<h2>Setup</h2>

<h3>Prerequisites</h3>
<ul>
  <li>
    Ensure you have <b>Node.js</b> installed.<br>
    Download Node.js (Windows Installer):<br>
    <a href="https://nodejs.org/en/download" target="_blank">Node.js — Download Node.js®</a>
  </li>
</ul>

<ul>
  <li>You must have an account for the following services:</li>
</ul>

<table>
  <tr>
    <th><b>Service</b></th>
    <th><b>Reasons why it's needed</b></th>
  </tr>
    
  <tr>
    <td>
      <b>
        <a href="https://supabase.com/dashboard/sign-in" target="_blank">Supabase</a>
      </b><br>
    </td>
    <td>
      <ul>
        <li>Gives you access in managing the app's database and user accounts.</li>
        <li>You need to obtain the project URL and API key of the app's project API for the app to connect to its database.</li>
        <li>You need to obtain the project's callback URL for Supabase to be authorized by the app's OAuth client from Google Auth Platform.</li>
      </ul>
    </td>
  </tr>
  
  <tr>
    <td>
      <b>
        <a href="https://accounts.google.com" target="_blank">Google</a>
      </b><br>
    </td>
    <td>
      <ul>
        <li>Allows the app to integrate OAuth for users to register and log in with an existing Google account.</li>
        <li>You need to obtain the client ID and client secret for the OAuth client created for the app for Supabase to recognize Google as an auth provider in account registration and authentication.</li>
      </ul>
    </td>
  </tr>

  <tr>
    <td>
      <b>
        <a href="https://vercel.com/login" target="_blank">Vercel</a>
      </b><br>
    </td>
    <td>
      <ul>
        <li>Allows the app to be deployed and accessed on the web.</li>
      </ul>
    </td>
  </tr>
</table>

<h3>Getting Started</h3>

<ul>
  <li><b>Running the project locally</b></li>
</ul>

<pre><code># Clone this repository
git clone https://github.com/andreiagbisit/lunatrak.git
  
# Navigate into the project root directory
cd lunatrak
  
# Install dependencies
npm install
  
# Start the app
npm run dev</code></pre>

<ul>
  <li>
    <code>.env</code>
  </li>
</ul>

<pre><code>NEXT_PUBLIC_SUPABASE_URL=[Supabase project URL]
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=[Supabase project API key]</code></pre>

<hr>
