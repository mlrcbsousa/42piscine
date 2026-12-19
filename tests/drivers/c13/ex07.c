#include "../driver.h"

#include "ft_btree.h"

__attribute__((weak)) t_btree	*btree_create_node(void *item)
{
	t_btree	*n = calloc(1, sizeof(t_btree));

	n->item = item;
	return (n);
}

/* a search tree of the inputs, by strcmp, equal items to the right */
__attribute__((unused)) static void	insert(t_btree **r, char *s)
{
	while (*r)
		r = strcmp(s, (*r)->item) < 0 ? &(*r)->left : &(*r)->right;
	*r = btree_create_node(s);
}

__attribute__((unused)) static t_btree	*tree(int n, char **s)
{
	t_btree	*r = NULL;

	for (int i = 0; i < n; i++)
		insert(&r, s[i]);
	return (r);
}

__attribute__((unused)) static void	release(t_btree *r)
{
	if (!r)
		return ;
	release(r->left);
	release(r->right);
	free(r);
}

__attribute__((unused)) static void	put(void *item)
{
	printf(" %s", (char *)item);
}

void	btree_apply_by_level(t_btree *root, void (*applyf)(void *item, int current_level, int is_first_elem));

static void	visit(void *item, int level, int first)
{
	if (first)
		printf("%slevel %d:", level ? "\n" : "", level);
	printf(" %s", (char *)item);
}

int	main(int argc, char **argv)
{
	INPUTS("m", "f", "t", "b", "h", "p", "x", "a", "z");
	t_btree	*r = tree(n_in, in);

	btree_apply_by_level(r, visit);
	printf("\n");
	release(r);
	return (0);
}
