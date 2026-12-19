#include "../driver.h"

int	ft_strncmp(char *s1, char *s2, unsigned int n);

/* triples: s1 s2 n */
int	main(int argc, char **argv)
{
	INPUTS("abc", "abd", "2", "abc", "abd", "3", "abc", "abc", "10", "", "a", "1", "a", "", "0", "ab", "abc", "3", "\xc3", "a", "1");
	for (int i = 0; i + 2 < n_in; i += 3)
	{
		unsigned int	n = atoi(in[i + 2]);
		int				got = ft_strncmp(in[i], in[i + 1], n);

		show(in[i]);
		printf(" vs ");
		show(in[i + 1]);
		printf(", %u -> sign %d (%s)\n", n, sign(got), verdict(sign(got) == sign(strncmp(in[i], in[i + 1], n))));
	}
	return (0);
}
