window.AppPages = window.AppPages || {};

window.AppPages.celular = () => `
<section class="generator-page" aria-labelledby="appbar-page">
  <div class="generator-layout">
    <div class="generator-card">
      <div class="field">
        <label for="phone-ddd">DDD / região</label>
        <select id="phone-ddd">
<optgroup label="Sudeste"><option value="11">SP — 11</option><option value="12">SP — 12</option><option value="13">SP — 13</option><option value="14">SP — 14</option><option value="15">SP — 15</option><option value="16">SP — 16</option><option value="17">SP — 17</option><option value="18">SP — 18</option><option value="19">SP — 19</option><option value="21">RJ — 21</option><option value="22">RJ — 22</option><option value="24">RJ — 24</option><option value="27">ES — 27</option><option value="28">ES — 28</option><option value="31">MG — 31</option><option value="32">MG — 32</option><option value="33">MG — 33</option><option value="34">MG — 34</option><option value="35">MG — 35</option><option value="37">MG — 37</option><option value="38">MG — 38</option></optgroup>
<optgroup label="Sul"><option value="41">PR — 41</option><option value="42">PR — 42</option><option value="43">PR — 43</option><option value="44">PR — 44</option><option value="45">PR — 45</option><option value="46">PR — 46</option><option value="47">SC — 47</option><option value="48">SC — 48</option><option value="49">SC — 49</option><option value="51">RS — 51</option><option value="53">RS — 53</option><option value="54">RS — 54</option><option value="55">RS — 55</option></optgroup>
<optgroup label="Centro-Oeste"><option value="61">DF/GO — 61</option><option value="62">GO — 62</option><option value="64">GO — 64</option><option value="65">MT — 65</option><option value="66">MT — 66</option><option value="67">MS — 67</option></optgroup>
<optgroup label="Nordeste"><option value="71">BA — 71</option><option value="73">BA — 73</option><option value="74">BA — 74</option><option value="75">BA — 75</option><option value="77">BA — 77</option><option value="79">SE — 79</option><option value="81">PE — 81</option><option value="82">AL — 82</option><option value="83">PB — 83</option><option value="84">RN — 84</option><option value="85">CE — 85</option><option value="86">PI — 86</option><option value="87">PE — 87</option><option value="88">CE — 88</option><option value="89">PI — 89</option><option value="98">MA — 98</option><option value="99">MA — 99</option></optgroup>
<optgroup label="Norte"><option value="63">TO — 63</option><option value="68">AC — 68</option><option value="69">RO — 69</option><option value="91">PA — 91</option><option value="92">AM — 92</option><option value="93">PA — 93</option><option value="94">PA — 94</option><option value="95">RR — 95</option><option value="96">AP — 96</option><option value="97">AM — 97</option></optgroup>
        </select>
      </div>
      <div class="field">
        <label for="phone-carrier">Operadora</label>
        <select id="phone-carrier">
          <option>Vivo</option><option>Claro</option><option>TIM</option><option>Algar Telecom</option><option>Sercomtel</option><option>Brisanet</option>
        </select>
      </div>
      <div class="actions">
        <button id="generate-celular" class="primary-action">Gerar</button>
      </div>
    </div>

    <div class="result-panel">
      <h2 class="panel-label">Resultado fictício</h2>
      <output id="generic-result" class="result-value">—</output>
      <p id="phone-meta" aria-live="polite"></p>
      <div class="result-footer">
        <button type="button" id="copy-celular" class="ghost-copy">Copiar</button>
      </div>
    </div>
  </div>
</section>`;
