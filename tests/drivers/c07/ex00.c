#include "../driver.h"

char	*ft_strdup(char *src);

int	main(int argc, char **argv)
{
	INPUTS("hello", "", "a longer string");
	for (int i = 0; i < n_in; i++)
	{
		char	*d = ft_strdup(in[i]);

		show(d);
		printf(" (%s, %s)\n", verdict(d && !strcmp(d, in[i])), d != in[i] ? "new memory" : "same pointer");
		free(d);
	}
	return (0);
}
