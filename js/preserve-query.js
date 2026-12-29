
            function c(t, r) {
                let n = r.indexOf("#")
                  , a = n === -1 ? r : r.substring(0, n)
                  , o = n === -1 ? "" : r.substring(n)
                  , e = a.indexOf("?");
                if (e === -1)
                    return a + t + o;
                let f = new URLSearchParams(t)
                  , u = a.substring(e + 1)
                  , s = new URLSearchParams(u);
                for (let[i,h] of f)
                    s.has(i) || s.append(i, h);
                return a.substring(0, e + 1) + s.toString() + o
            }
            if (window.location.search) {
                let t = document.querySelectorAll('div#main a[href^="#"],div#main a[href^="/"],div#main a[href^="."]');
                for (let r of t) {
                    let n = c(window.location.search, r.href);
                    r.setAttribute("href", n)
                }
            }
        