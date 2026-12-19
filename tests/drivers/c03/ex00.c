#include "../driver.h"

int	ft_strcmp(char *s1, char *s2);

/* pairs of inputs */
int	main(int argc, char **argv)
{
	INPUTS("abc", "abc", "abc", "abd", "abd", "abc", "", "a", "a", "", "abc", "ab", "\xc3", "a");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		int	got = ft_strcmp(in[i], in[i + 1]);

		show(in[i]);
		printf(" vs ");
		show(in[i + 1]);
		printf(" -> sign %d (%s)\n", sign(got), verdict(sign(got) == sign(strcmp(in[i], in[i + 1]))));
	}
	return (0);
}
